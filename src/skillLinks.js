/**
 * Maps technical skill names to their corresponding GeeksforGeeks learning resources.
 */
export const SKILL_RESOURCE_URLS = {
  "Core Java": "https://www.geeksforgeeks.org/java/",
  Python: "https://www.geeksforgeeks.org/python-programming-language/",
  "C#": "https://www.geeksforgeeks.org/csharp-programming-language/",
  JavaScript: "https://www.geeksforgeeks.org/javascript/",
  HTML: "https://www.geeksforgeeks.org/html/",
  CSS: "https://www.geeksforgeeks.org/css/",
  "HTML / CSS": "https://www.geeksforgeeks.org/html/",
  "React.js": "https://www.geeksforgeeks.org/reactjs/react/",
  "Node.js": "https://www.geeksforgeeks.org/nodejs/",
  "Express.js": "https://www.geeksforgeeks.org/node-js/express-js/",
  PHP: "https://www.geeksforgeeks.org/php/php-tutorial/",
  MySQL: "https://www.geeksforgeeks.org/mysql/mysql-tutorial/",
  MongoDB: "https://www.geeksforgeeks.org/mongodb/mongodb-tutorial/",
  PostgreSQL: "https://www.geeksforgeeks.org/postgresql/postgresql-tutorial/",
  "Git / GitHub": "https://www.geeksforgeeks.org/git/git-tutorial/",
  "Java Selenium": "https://www.geeksforgeeks.org/software-testing/selenium-with-java-tutorial/",
  "REST APIs": "https://www.geeksforgeeks.org/node-js/rest-api-introduction/",
  "MERN Stack": "https://www.geeksforgeeks.org/mern/understand-mern-stack/",
  "Agile / SDLC": "https://www.geeksforgeeks.org/software-engineering/software-development-life-cycle-sdlc/",
};

/**
 * Returns the mapped GeeksforGeeks resource URL for a given skill name, or null if unmapped.
 */
export function getSkillResourceUrl(skillName) {
  if (typeof skillName !== "string") return null;
  return SKILL_RESOURCE_URLS[skillName.trim()] ?? null;
}

