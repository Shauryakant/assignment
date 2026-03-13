const registerForm = document.querySelector("#register-form");
const loginForm = document.querySelector("#login-form");
const projectForm = document.querySelector("#project-form");
const currentUserOutput = document.querySelector("#current-user-output");
const responseOutput = document.querySelector("#response-output");
const projectList = document.querySelector("#project-list");
const currentUserButton = document.querySelector("#current-user-btn");
const logoutButton = document.querySelector("#logout-btn");
const loadProjectsButton = document.querySelector("#load-projects-btn");
const resetProjectButton = document.querySelector("#reset-project-btn");

const writeOutput = (element, payload) => {
  element.textContent =
    typeof payload === "string" ? payload : JSON.stringify(payload, null, 2);
};

const resetProjectForm = () => {
  projectForm.reset();
  projectForm.elements.projectId.value = "";
};

const fetchJson = async (path, options = {}) => {
  const headers = new Headers(options.headers || {});
  if (!headers.has("Content-Type") && options.body) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(path, {
    ...options,
    headers,
    credentials: "include",
  });

  const payload = await response.json().catch(() => ({
    success: false,
    message: "Invalid JSON response",
  }));

  return { response, payload };
};

const tryRefreshSession = async () => {
  const { response } = await fetchJson("/api/v1/auth/refresh-token", {
    method: "POST",
  });

  return response.ok;
};

const request = async (path, options = {}, config = {}) => {
  const { silent = false, retryOnUnauthorized = true } = config;
  const { response, payload } = await fetchJson(path, options);

  if (!silent) {
    writeOutput(responseOutput, payload);
  }

  if (response.status === 401 && retryOnUnauthorized) {
    const refreshed = await tryRefreshSession();
    if (refreshed) {
      return request(path, options, { ...config, retryOnUnauthorized: false });
    }
  }

  if (!response.ok) {
    throw new Error(payload.message || "Request failed");
  }

  return payload;
};

const renderProjects = (projects = []) => {
  if (!projects.length) {
    projectList.innerHTML =
      '<div class="project-card"><p>No projects found yet.</p></div>';
    return;
  }

  projectList.innerHTML = projects
    .map((project) => {
      const owner = project.createdBy?.email || "unknown";
      return `
        <article class="project-card">
          <header>
            <div>
              <h3>${project.name}</h3>
              <p>${project.description}</p>
            </div>
            <span>${project._id}</span>
          </header>
          <p class="project-meta">Owner: ${owner}</p>
          <div class="project-actions">
            <button type="button" data-action="edit" data-id="${project._id}">Edit</button>
            <button type="button" data-action="delete" data-id="${project._id}" class="secondary">Delete</button>
          </div>
        </article>
      `;
    })
    .join("");
};

const loadProjects = async () => {
  try {
    const payload = await request("/api/v1/projects", {}, { silent: true });
    renderProjects(payload.data || []);
  } catch (error) {
    renderProjects([]);
  }
};

const loadCurrentUser = async () => {
  try {
    const payload = await request("/api/v1/auth/current-user", {}, { silent: true });
    writeOutput(currentUserOutput, payload);
    return payload.data;
  } catch (error) {
    writeOutput(currentUserOutput, "No authenticated session.");
    return null;
  }
};

registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(registerForm);
  const body = Object.fromEntries(formData.entries());

  try {
    await request("/api/v1/auth/register", {
      method: "POST",
      body: JSON.stringify(body),
    });
    registerForm.reset();
  } catch (error) {
    writeOutput(responseOutput, error.message);
  }
});

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(loginForm);
  const body = Object.fromEntries(formData.entries());

  try {
    await request("/api/v1/auth/login", {
      method: "POST",
      body: JSON.stringify(body),
    });
    await loadCurrentUser();
    await loadProjects();
    loginForm.reset();
  } catch (error) {
    writeOutput(responseOutput, error.message);
  }
});

projectForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(projectForm);
  const projectId = formData.get("projectId");
  const body = {
    name: formData.get("name"),
    description: formData.get("description"),
  };

  try {
    await request(
      projectId ? `/api/v1/projects/${projectId}` : "/api/v1/projects",
      {
        method: projectId ? "PUT" : "POST",
        body: JSON.stringify(body),
      },
    );
    resetProjectForm();
    await loadProjects();
  } catch (error) {
    writeOutput(responseOutput, error.message);
  }
});

projectList.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) {
    return;
  }

  const { action, id } = button.dataset;
  if (!id) {
    return;
  }

  if (action === "edit") {
    try {
      const payload = await request(`/api/v1/projects/${id}`);
      const project = payload.data;
      projectForm.elements.projectId.value = project._id;
      projectForm.elements.name.value = project.name;
      projectForm.elements.description.value = project.description;
      window.scrollTo({ top: projectForm.offsetTop - 24, behavior: "smooth" });
    } catch (error) {
      writeOutput(responseOutput, error.message);
    }
  }

  if (action === "delete") {
    try {
      await request(`/api/v1/projects/${id}`, {
        method: "DELETE",
      });
      if (projectForm.elements.projectId.value === id) {
        resetProjectForm();
      }
      await loadProjects();
    } catch (error) {
      writeOutput(responseOutput, error.message);
    }
  }
});

currentUserButton.addEventListener("click", () => {
  loadCurrentUser();
});

logoutButton.addEventListener("click", async () => {
  try {
    await request(
      "/api/v1/auth/logout",
      {
        method: "POST",
      },
      { retryOnUnauthorized: false },
    );
  } catch (error) {
    writeOutput(responseOutput, error.message);
  } finally {
    writeOutput(currentUserOutput, "Logged out.");
    renderProjects([]);
  }
});

loadProjectsButton.addEventListener("click", () => {
  loadProjects();
});

resetProjectButton.addEventListener("click", () => {
  resetProjectForm();
});

loadCurrentUser().then((user) => {
  if (user) {
    loadProjects();
    return;
  }

  tryRefreshSession()
    .then((refreshed) => {
      if (!refreshed) {
        renderProjects([]);
        return null;
      }
      return loadCurrentUser();
    })
    .then((refreshedUser) => {
      if (refreshedUser) {
        loadProjects();
      } else {
        renderProjects([]);
      }
    })
    .catch(() => {
      renderProjects([]);
    });
});
