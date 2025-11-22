import express from "express";
import cursos from "./cursos";

const app = express();
const port = 3333;

app.get("/", (req, res) => {
  res.status(200).send(cursos);
});

app.get("/sigla/:sigla", (req, res) => {
  const siglaRaw = req.params?.sigla;

  if (!siglaRaw) {
    return res.status(400).send("sigla ausente");
  }

  const siglaUrl = siglaRaw.toUpperCase();
  const cursoEncontrado = cursos.find((curso) => curso.sigla === siglaUrl);
  if (!cursoEncontrado) {
    res
      .status(404)
      .send("Não existe no ISPCAALA um curso com a sigla informada!");
    return;
  }
  res.status(200).send(cursoEncontrado);
});

app.get("/departamento/:departamento", (req, res) => {
  const departamentoRaw = req.params?.departamento;

  if (!departamentoRaw) {
    return res.status(400).send("departamento ausente");
  }

  const departamentoUrl = departamentoRaw;

  const cursosEncontrado = cursos.filter(
    (curso) => curso.departamento === departamentoUrl
  );
  if (cursosEncontrado.length === 0) {
    res.status(404).send("Nenhum curso encontrado para esse departamento");
    return;
  }
  res.status(200).send(cursosEncontrado);
});

app.put("/:sigla", (req, res) => {
  const siglaUrl = req.params.sigla.toUpperCase();
  const cursoEncontrado = cursos.find((time) => time.sigla === siglaUrl);
  const campos = Object.keys(req.body);

  for (let campo of campos) {
    (cursoEncontrado as any)[campo] = req.body[campo];
  }
  res.status(200).send(cursoEncontrado);
});

app.post("/", (req, res) => {
  const cursoNovo = req.body;
  cursos.push(cursoNovo);
  res.status(200).send(cursoNovo);
});

app.delete("/:sigla", (req, res) => {
  const siglaRaw = req.params?.sigla;

  if (!siglaRaw) return res.status(400).send("Sigla ausente");

  const siglaUrl = siglaRaw.toUpperCase();

  const idxCursoEncontrado = cursos.findIndex(
    (curso) => curso.sigla === siglaUrl
  );

  if (idxCursoEncontrado === -1)
    return res.status(404).send("Curso não encontrado");

  const cursoRemovido = cursos.splice(idxCursoEncontrado, 1);
  res.status(200).send(cursoRemovido);
});

app.listen(port, () => console.log("servidor rodando"));
