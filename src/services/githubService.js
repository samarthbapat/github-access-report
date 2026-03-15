const githubClient = require("../config/githubClient");

const USERNAME = process.env.ORG_NAME;

// Fetch all repositories of the user (with pagination)
async function getAllRepositories() {

  let repos = [];
  let page = 1;

  try {

    while (true) {

      const response = await githubClient.get(`/users/${USERNAME}/repos`, {
        params: {
          per_page: 100,
          page: page
        }
      });

      if (response.data.length === 0) break;

      repos = repos.concat(response.data);
      page++;

    }

    return repos;

  } catch (error) {

    console.error(
      "Error fetching repositories:",
      error.response?.data || error.message
    );

    throw error;
  }

}


// Fetch contributors of a repository
async function getCollaborators(repoName) {

  try {

    const response = await githubClient.get(
      `/repos/${USERNAME}/${repoName}/contributors`,
      {
        params: {
          per_page: 100
        }
      }
    );

    return response.data;

  } catch (error) {

    console.error(
      `Error fetching contributors for ${repoName}:`,
      error.response?.data || error.message
    );

    throw error;

  }

}

module.exports = {
  getAllRepositories,
  getCollaborators
};