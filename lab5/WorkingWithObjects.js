const assignment = {
  id: 1,
  title: "NodeJS Assignment",
  description: "Create a NodeJS server with ExpressJS",
  due: "2021-10-10",
  completed: false,
  score: 0,
};

const module = {
  id: 1,
  name: "Introduction to NodeJS",
  description: "Learn the basics of NodeJS and Express",
  course: "CS5610",
};

export default function WorkingWithObjects(app) {
  const getAssignment = (req, res) => res.json(assignment);
  const getAssignmentTitle = (req, res) => res.json(assignment.title);
  const setAssignmentTitle = (req, res) => { assignment.title = req.params.newTitle; res.json(assignment); };
  const setAssignmentScore = (req, res) => { assignment.score = parseFloat(req.params.newScore); res.json(assignment); };
  const setAssignmentCompleted = (req, res) => { assignment.completed = req.params.completed === "true"; res.json(assignment); };
  const getModule = (req, res) => res.json(module);
  const getModuleName = (req, res) => res.json(module.name);
  const setModuleName = (req, res) => { module.name = req.params.newName; res.json(module); };
  const setModuleDescription = (req, res) => { module.description = req.params.newDescription; res.json(module); };

  app.get("/lab5/assignment/title/:newTitle", setAssignmentTitle);
  app.get("/lab5/assignment/score/:newScore", setAssignmentScore);
  app.get("/lab5/assignment/completed/:completed", setAssignmentCompleted);
  app.get("/lab5/assignment/title", getAssignmentTitle);
  app.get("/lab5/assignment", getAssignment);
  app.get("/lab5/module/name/:newName", setModuleName);
  app.get("/lab5/module/description/:newDescription", setModuleDescription);
  app.get("/lab5/module/name", getModuleName);
  app.get("/lab5/module", getModule);
}