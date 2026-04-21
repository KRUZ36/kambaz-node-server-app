import QuizzesDao from "./dao.js";
import AttemptsDao from "./attempts/dao.js";

export default function QuizRoutes(app, db) {
  const dao = QuizzesDao();
  const attemptsDao = AttemptsDao();

  const findQuizzesForCourse = async (req, res) => {
  const { courseId } = req.params;
  const currentUser = req.session["currentUser"];
  const quizzes = await dao.findQuizzesForCourse(courseId);

  if (!currentUser || currentUser.role === "STUDENT") {
    return res.json(quizzes.filter((q) => q.published === true));
  }

  res.json(quizzes);
};

  const findQuizById = async (req, res) => {
    const { quizId } = req.params;
    const quiz = await dao.findQuizById(quizId);
    res.json(quiz);
  };

  const createQuiz = async (req, res) => {
    const { courseId } = req.params;
    const quiz = { ...req.body, course: courseId };
    const newQuiz = await dao.createQuiz(quiz);
    res.json(newQuiz);
  };

  const updateQuiz = async (req, res) => {
    const { quizId } = req.params;
    await dao.updateQuiz(quizId, req.body);
    const updated = await dao.findQuizById(quizId);
    res.json(updated);
  };

  const deleteQuiz = async (req, res) => {
    const { quizId } = req.params;
    const status = await dao.deleteQuiz(quizId);
    res.json(status);
  };

  const publishQuiz = async (req, res) => {
    const { quizId } = req.params;
    await dao.publishQuiz(quizId);
    const updated = await dao.findQuizById(quizId);
    res.json(updated);
  };

  const unpublishQuiz = async (req, res) => {
    const { quizId } = req.params;
    await dao.unpublishQuiz(quizId);
    const updated = await dao.findQuizById(quizId);
    res.json(updated);
  };

  const saveAttempt = async (req, res) => {
    const { quizId } = req.params;
    const currentUser = req.session["currentUser"];
    if (!currentUser) { res.sendStatus(401); return; }
    const attempt = {
      ...req.body,
      quiz: quizId,
      user: currentUser._id,
    };
    const saved = await attemptsDao.saveAttempt(attempt);
    res.json(saved);
  };

  const getLastAttempt = async (req, res) => {
    const { quizId } = req.params;
    const currentUser = req.session["currentUser"];
    if (!currentUser) { res.sendStatus(401); return; }
    const attempt = await attemptsDao.findLastAttempt(quizId, currentUser._id);
    res.json(attempt);
  };

  const getAttemptCount = async (req, res) => {
    const { quizId } = req.params;
    const currentUser = req.session["currentUser"];
    if (!currentUser) { res.sendStatus(401); return; }
    const count = await attemptsDao.countAttempts(quizId, currentUser._id);
    res.json({ count });
  };

  app.get("/api/courses/:courseId/quizzes", findQuizzesForCourse);
  app.get("/api/quizzes/:quizId", findQuizById);
  app.post("/api/courses/:courseId/quizzes", createQuiz);
  app.put("/api/quizzes/:quizId", updateQuiz);
  app.delete("/api/quizzes/:quizId", deleteQuiz);
  app.put("/api/quizzes/:quizId/publish", publishQuiz);
  app.put("/api/quizzes/:quizId/unpublish", unpublishQuiz);
  app.post("/api/quizzes/:quizId/attempts", saveAttempt);
  app.get("/api/quizzes/:quizId/attempts/last", getLastAttempt);
  app.get("/api/quizzes/:quizId/attempts/count", getAttemptCount);
}