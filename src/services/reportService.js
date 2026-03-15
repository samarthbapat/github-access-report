const githubService = require("./githubService");
const cache = require("../cache/cache");

async function generateAccessReport() {

  const cached = cache.get("access_report");
  if (cached) {
    return cached;
  }

  const repos = await githubService.getAllRepositories();

  const userRepoMap = {};

  for (const repo of repos) {

    let contributors = [];

    try {
      contributors = await githubService.getCollaborators(repo.name);
    } catch (err) {
      console.log("Skipping repo:", repo.name);
      continue;
    }

    for (const user of contributors) {

      const username = user.login;

      if (!username) continue;

      if (!userRepoMap[username]) {
        userRepoMap[username] = [];
      }

      userRepoMap[username].push(repo.name);

    }

  }

  cache.set("access_report", userRepoMap);

  return userRepoMap;
}

module.exports = {
  generateAccessReport
};