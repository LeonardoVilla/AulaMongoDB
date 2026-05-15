/* global use, db */
// MongoDB Playground — Gestão Escolar Completa (banco novo)
// Banco: gesteba-educ
// Coleções: unidades, cursos, disciplinas, professores, alunos, turmas, matriculas, notas, frequencias

use('gesteba-educ');

// ─────────────────────────────────────────────
// 1. UNIDADES (unidades operativas / escolas)
// ─────────────────────────────────────────────
db.getCollection('unidades').insertMany([
  { _id: 'UND001', nome: 'SENAC Cuiabá Centro',    cidade: 'Cuiabá',       uf: 'MT', ativa: true },
  { _id: 'UND002', nome: 'SENAC Rondonópolis',      cidade: 'Rondonópolis', uf: 'MT', ativa: true },
  { _id: 'UND003', nome: 'SENAC Sinop',             cidade: 'Sinop',        uf: 'MT', ativa: true },
]);

// ─────────────────────────────────────────────
// 2. CURSOS
// ─────────────────────────────────────────────
db.getCollection('cursos').insertMany([
  { _id: 'CUR001', nome: 'Técnico em Administração',   carga_horaria: 1200, nivel: 'Técnico', area: 'Gestão', ativo: true },
  { _id: 'CUR002', nome: 'Técnico em Enfermagem',      carga_horaria: 1800, nivel: 'Técnico', area: 'Saúde',  ativo: true },
  { _id: 'CUR003', nome: 'Técnico em Informática',     carga_horaria: 1000, nivel: 'Técnico', area: 'TI',     ativo: true },
  { _id: 'CUR004', nome: 'FIC Informática Básica',     carga_horaria: 160,  nivel: 'FIC',     area: 'TI',     ativo: true },
  { _id: 'CUR005', nome: 'FIC Atendimento ao Cliente', carga_horaria: 80,   nivel: 'FIC',     area: 'Gestão', ativo: true },
]);

// ─────────────────────────────────────────────
// 3. DISCIPLINAS
// ─────────────────────────────────────────────
db.getCollection('disciplinas').insertMany([
  { _id: 'DIS001', nome: 'Comunicação Empresarial', carga_horaria: 80,  curso_id: 'CUR001' },
  { _id: 'DIS002', nome: 'Matemática Financeira',   carga_horaria: 80,  curso_id: 'CUR001' },
  { _id: 'DIS003', nome: 'Gestão de Pessoas',        carga_horaria: 60,  curso_id: 'CUR001' },
  { _id: 'DIS004', nome: 'Anatomia e Fisiologia',    carga_horaria: 120, curso_id: 'CUR002' },
  { _id: 'DIS005', nome: 'Farmacologia Básica',      carga_horaria: 80,  curso_id: 'CUR002' },
  { _id: 'DIS006', nome: 'Cuidados de Enfermagem',   carga_horaria: 200, curso_id: 'CUR002' },
  { _id: 'DIS007', nome: 'Lógica de Programação',    carga_horaria: 80,  curso_id: 'CUR003' },
  { _id: 'DIS008', nome: 'Banco de Dados',            carga_horaria: 80,  curso_id: 'CUR003' },
  { _id: 'DIS009', nome: 'Redes de Computadores',    carga_horaria: 60,  curso_id: 'CUR003' },
  { _id: 'DIS010', nome: 'Windows e Internet',        carga_horaria: 40,  curso_id: 'CUR004' },
  { _id: 'DIS011', nome: 'Pacote Office',             carga_horaria: 60,  curso_id: 'CUR004' },
  { _id: 'DIS012', nome: 'Técnicas de Atendimento',  carga_horaria: 40,  curso_id: 'CUR005' },
  { _id: 'DIS013', nome: 'Comunicação com o Cliente', carga_horaria: 40,  curso_id: 'CUR005' },
]);

// ─────────────────────────────────────────────
// 4. PROFESSORES
// ─────────────────────────────────────────────
db.getCollection('professores').insertMany([
  { _id: 'PRF001', nome: 'Ana Paula Souza',     cpf: '111.222.333-01', email: 'ana.souza@senac.br',     unidade_id: 'UND001', disciplinas: ['DIS001','DIS003'], ativo: true },
  { _id: 'PRF002', nome: 'Carlos Eduardo Lima', cpf: '111.222.333-02', email: 'carlos.lima@senac.br',   unidade_id: 'UND001', disciplinas: ['DIS002'],         ativo: true },
  { _id: 'PRF003', nome: 'Fernanda Oliveira',   cpf: '111.222.333-03', email: 'fernanda.oli@senac.br',  unidade_id: 'UND002', disciplinas: ['DIS004','DIS005'], ativo: true },
  { _id: 'PRF004', nome: 'Marcos Antônio Reis', cpf: '111.222.333-04', email: 'marcos.reis@senac.br',   unidade_id: 'UND002', disciplinas: ['DIS006'],         ativo: true },
  { _id: 'PRF005', nome: 'Juliana Ferreira',    cpf: '111.222.333-05', email: 'juliana.ferr@senac.br',  unidade_id: 'UND001', disciplinas: ['DIS007','DIS008'], ativo: true },
  { _id: 'PRF006', nome: 'Roberto Nunes',       cpf: '111.222.333-06', email: 'roberto.nunes@senac.br', unidade_id: 'UND003', disciplinas: ['DIS009','DIS010'], ativo: true },
  { _id: 'PRF007', nome: 'Patrícia Almeida',    cpf: '111.222.333-07', email: 'patricia.alm@senac.br',  unidade_id: 'UND003', disciplinas: ['DIS011','DIS012'], ativo: true },
  { _id: 'PRF008', nome: 'Diego Carvalho',      cpf: '111.222.333-08', email: 'diego.carv@senac.br',    unidade_id: 'UND001', disciplinas: ['DIS013'],         ativo: false },
]);

// ─────────────────────────────────────────────
// 5. ALUNOS
// ─────────────────────────────────────────────
db.getCollection('alunos').insertMany([
  { _id: 'ALU001', nome: 'Bruno Henrique Costa',  cpf: '222.333.444-01', email: 'bruno.costa@email.com',  data_nascimento: new Date('2000-05-12'), sexo: 'M', unidade_id: 'UND001' },
  { _id: 'ALU002', nome: 'Camila Rocha Pereira',  cpf: '222.333.444-02', email: 'camila.rocha@email.com', data_nascimento: new Date('1999-08-20'), sexo: 'F', unidade_id: 'UND001' },
  { _id: 'ALU003', nome: 'Daniel Martins Silva',  cpf: '222.333.444-03', email: 'daniel.mart@email.com',  data_nascimento: new Date('2001-03-07'), sexo: 'M', unidade_id: 'UND002' },
  { _id: 'ALU004', nome: 'Eduarda Lima Borges',   cpf: '222.333.444-04', email: 'eduarda.lima@email.com', data_nascimento: new Date('2002-11-15'), sexo: 'F', unidade_id: 'UND002' },
  { _id: 'ALU005', nome: 'Felipe Araújo Moura',   cpf: '222.333.444-05', email: 'felipe.arau@email.com',  data_nascimento: new Date('1998-07-30'), sexo: 'M', unidade_id: 'UND001' },
  { _id: 'ALU006', nome: 'Gabriela Santos Dias',  cpf: '222.333.444-06', email: 'gabriela.sd@email.com',  data_nascimento: new Date('2000-01-22'), sexo: 'F', unidade_id: 'UND003' },
  { _id: 'ALU007', nome: 'Hugo Mendes Carvalho',  cpf: '222.333.444-07', email: 'hugo.mend@email.com',    data_nascimento: new Date('2003-09-10'), sexo: 'M', unidade_id: 'UND003' },
  { _id: 'ALU008', nome: 'Isabela Torres Neves',  cpf: '222.333.444-08', email: 'isabela.tor@email.com',  data_nascimento: new Date('2001-04-03'), sexo: 'F', unidade_id: 'UND001' },
  { _id: 'ALU009', nome: 'João Victor Andrade',   cpf: '222.333.444-09', email: 'joao.vic@email.com',     data_nascimento: new Date('1997-12-18'), sexo: 'M', unidade_id: 'UND002' },
  { _id: 'ALU010', nome: 'Karen Souza Barbosa',   cpf: '222.333.444-10', email: 'karen.sou@email.com',    data_nascimento: new Date('2002-06-25'), sexo: 'F', unidade_id: 'UND001' },
  { _id: 'ALU011', nome: 'Lucas Fernandes Pinto', cpf: '222.333.444-11', email: 'lucas.fern@email.com',   data_nascimento: new Date('2000-10-08'), sexo: 'M', unidade_id: 'UND003' },
  { _id: 'ALU012', nome: 'Marina Gomes Ribeiro',  cpf: '222.333.444-12', email: 'marina.gom@email.com',   data_nascimento: new Date('1999-02-14'), sexo: 'F', unidade_id: 'UND002' },
]);

// ─────────────────────────────────────────────
// 6. TURMAS
// ─────────────────────────────────────────────
db.getCollection('turmas').insertMany([
  {
    _id: 'TUR001', codigo: 'ADM-2025-01', curso_id: 'CUR001', unidade_id: 'UND001',
    professor_id: 'PRF001', ano: 2025, semestre: 1,
    data_inicio: new Date('2025-02-03'), data_fim: new Date('2025-07-31'),
    turno: 'Noturno', vagas: 30, situacao: 'Encerrada'
  },
  {
    _id: 'TUR002', codigo: 'ENF-2025-01', curso_id: 'CUR002', unidade_id: 'UND002',
    professor_id: 'PRF003', ano: 2025, semestre: 1,
    data_inicio: new Date('2025-02-03'), data_fim: new Date('2025-12-19'),
    turno: 'Matutino', vagas: 25, situacao: 'Em andamento'
  },
  {
    _id: 'TUR003', codigo: 'INF-2025-01', curso_id: 'CUR003', unidade_id: 'UND001',
    professor_id: 'PRF005', ano: 2025, semestre: 1,
    data_inicio: new Date('2025-02-03'), data_fim: new Date('2025-11-28'),
    turno: 'Vespertino', vagas: 20, situacao: 'Em andamento'
  },
  {
    _id: 'TUR004', codigo: 'FIC-INF-2025-01', curso_id: 'CUR004', unidade_id: 'UND003',
    professor_id: 'PRF006', ano: 2025, semestre: 1,
    data_inicio: new Date('2025-03-10'), data_fim: new Date('2025-06-30'),
    turno: 'Matutino', vagas: 15, situacao: 'Encerrada'
  },
  {
    _id: 'TUR005', codigo: 'FIC-ATC-2025-01', curso_id: 'CUR005', unidade_id: 'UND001',
    professor_id: 'PRF007', ano: 2025, semestre: 2,
    data_inicio: new Date('2025-08-04'), data_fim: new Date('2025-11-28'),
    turno: 'Noturno', vagas: 20, situacao: 'Em andamento'
  },
]);

// ─────────────────────────────────────────────
// 7. MATRÍCULAS
// ─────────────────────────────────────────────
db.getCollection('matriculas').insertMany([
  { _id: 'MAT001', aluno_id: 'ALU001', turma_id: 'TUR001', data_matricula: new Date('2025-01-20'), situacao: 'Concluído',   tipo_saida: null },
  { _id: 'MAT002', aluno_id: 'ALU002', turma_id: 'TUR001', data_matricula: new Date('2025-01-21'), situacao: 'Concluído',   tipo_saida: null },
  { _id: 'MAT003', aluno_id: 'ALU005', turma_id: 'TUR001', data_matricula: new Date('2025-01-22'), situacao: 'Cancelado',   tipo_saida: 'Desistência' },
  { _id: 'MAT004', aluno_id: 'ALU003', turma_id: 'TUR002', data_matricula: new Date('2025-01-25'), situacao: 'Matriculado', tipo_saida: null },
  { _id: 'MAT005', aluno_id: 'ALU004', turma_id: 'TUR002', data_matricula: new Date('2025-01-25'), situacao: 'Matriculado', tipo_saida: null },
  { _id: 'MAT006', aluno_id: 'ALU009', turma_id: 'TUR002', data_matricula: new Date('2025-01-26'), situacao: 'Trancado',    tipo_saida: 'Trancamento' },
  { _id: 'MAT007', aluno_id: 'ALU001', turma_id: 'TUR003', data_matricula: new Date('2025-01-28'), situacao: 'Matriculado', tipo_saida: null },
  { _id: 'MAT008', aluno_id: 'ALU008', turma_id: 'TUR003', data_matricula: new Date('2025-01-28'), situacao: 'Matriculado', tipo_saida: null },
  { _id: 'MAT009', aluno_id: 'ALU010', turma_id: 'TUR003', data_matricula: new Date('2025-01-29'), situacao: 'Matriculado', tipo_saida: null },
  { _id: 'MAT010', aluno_id: 'ALU006', turma_id: 'TUR004', data_matricula: new Date('2025-03-05'), situacao: 'Concluído',   tipo_saida: null },
  { _id: 'MAT011', aluno_id: 'ALU007', turma_id: 'TUR004', data_matricula: new Date('2025-03-05'), situacao: 'Concluído',   tipo_saida: null },
  { _id: 'MAT012', aluno_id: 'ALU011', turma_id: 'TUR004', data_matricula: new Date('2025-03-06'), situacao: 'Reprovado',   tipo_saida: null },
  { _id: 'MAT013', aluno_id: 'ALU002', turma_id: 'TUR005', data_matricula: new Date('2025-07-15'), situacao: 'Matriculado', tipo_saida: null },
  { _id: 'MAT014', aluno_id: 'ALU010', turma_id: 'TUR005', data_matricula: new Date('2025-07-16'), situacao: 'Matriculado', tipo_saida: null },
  { _id: 'MAT015', aluno_id: 'ALU012', turma_id: 'TUR005', data_matricula: new Date('2025-07-16'), situacao: 'Matriculado', tipo_saida: null },
]);

// ─────────────────────────────────────────────
// 8. NOTAS (por disciplina dentro da turma)
// ─────────────────────────────────────────────
db.getCollection('notas').insertMany([
  // TUR001 — Técnico Administração (encerrada)
  { matricula_id: 'MAT001', disciplina_id: 'DIS001', nota_1: 8.5, nota_2: 9.0,  nota_final: 8.75, situacao: 'Aprovado'  },
  { matricula_id: 'MAT001', disciplina_id: 'DIS002', nota_1: 7.0, nota_2: 8.0,  nota_final: 7.50, situacao: 'Aprovado'  },
  { matricula_id: 'MAT001', disciplina_id: 'DIS003', nota_1: 6.0, nota_2: 6.5,  nota_final: 6.25, situacao: 'Aprovado'  },
  { matricula_id: 'MAT002', disciplina_id: 'DIS001', nota_1: 9.0, nota_2: 9.5,  nota_final: 9.25, situacao: 'Aprovado'  },
  { matricula_id: 'MAT002', disciplina_id: 'DIS002', nota_1: 5.0, nota_2: 6.0,  nota_final: 5.50, situacao: 'Reprovado' },
  { matricula_id: 'MAT002', disciplina_id: 'DIS003', nota_1: 7.5, nota_2: 8.0,  nota_final: 7.75, situacao: 'Aprovado'  },

  // TUR002 — Técnico Enfermagem
  { matricula_id: 'MAT004', disciplina_id: 'DIS004', nota_1: 7.0, nota_2: 7.5,  nota_final: 7.25, situacao: 'Aprovado'  },
  { matricula_id: 'MAT004', disciplina_id: 'DIS005', nota_1: 8.0, nota_2: 8.5,  nota_final: 8.25, situacao: 'Aprovado'  },
  { matricula_id: 'MAT005', disciplina_id: 'DIS004', nota_1: 6.5, nota_2: 7.0,  nota_final: 6.75, situacao: 'Aprovado'  },
  { matricula_id: 'MAT005', disciplina_id: 'DIS005', nota_1: 4.5, nota_2: 5.5,  nota_final: 5.00, situacao: 'Reprovado' },

  // TUR003 — Técnico Informática
  { matricula_id: 'MAT007', disciplina_id: 'DIS007', nota_1: 9.5, nota_2: 10.0, nota_final: 9.75, situacao: 'Aprovado'  },
  { matricula_id: 'MAT007', disciplina_id: 'DIS008', nota_1: 8.0, nota_2: 9.0,  nota_final: 8.50, situacao: 'Aprovado'  },
  { matricula_id: 'MAT008', disciplina_id: 'DIS007', nota_1: 6.0, nota_2: 7.0,  nota_final: 6.50, situacao: 'Aprovado'  },
  { matricula_id: 'MAT008', disciplina_id: 'DIS008', nota_1: 5.5, nota_2: 5.0,  nota_final: 5.25, situacao: 'Reprovado' },
  { matricula_id: 'MAT009', disciplina_id: 'DIS007', nota_1: 7.0, nota_2: 8.0,  nota_final: 7.50, situacao: 'Aprovado'  },
  { matricula_id: 'MAT009', disciplina_id: 'DIS008', nota_1: 8.5, nota_2: 9.0,  nota_final: 8.75, situacao: 'Aprovado'  },

  // TUR004 — FIC Informática Básica (encerrada)
  { matricula_id: 'MAT010', disciplina_id: 'DIS010', nota_1: 9.0, nota_2: null, nota_final: 9.00, situacao: 'Aprovado'  },
  { matricula_id: 'MAT010', disciplina_id: 'DIS011', nota_1: 8.5, nota_2: null, nota_final: 8.50, situacao: 'Aprovado'  },
  { matricula_id: 'MAT011', disciplina_id: 'DIS010', nota_1: 8.0, nota_2: null, nota_final: 8.00, situacao: 'Aprovado'  },
  { matricula_id: 'MAT011', disciplina_id: 'DIS011', nota_1: 7.5, nota_2: null, nota_final: 7.50, situacao: 'Aprovado'  },
  { matricula_id: 'MAT012', disciplina_id: 'DIS010', nota_1: 4.0, nota_2: null, nota_final: 4.00, situacao: 'Reprovado' },
  { matricula_id: 'MAT012', disciplina_id: 'DIS011', nota_1: 3.5, nota_2: null, nota_final: 3.50, situacao: 'Reprovado' },
]);

// ─────────────────────────────────────────────
// 9. FREQUÊNCIAS (registros diários por turma)
// ─────────────────────────────────────────────
db.getCollection('frequencias').insertMany([
  // TUR003 — aulas de março/2025
  { matricula_id: 'MAT007', turma_id: 'TUR003', data_aula: new Date('2025-03-03'), presente: true,  justificado: false },
  { matricula_id: 'MAT007', turma_id: 'TUR003', data_aula: new Date('2025-03-10'), presente: true,  justificado: false },
  { matricula_id: 'MAT007', turma_id: 'TUR003', data_aula: new Date('2025-03-17'), presente: false, justificado: true  },
  { matricula_id: 'MAT007', turma_id: 'TUR003', data_aula: new Date('2025-03-24'), presente: true,  justificado: false },
  { matricula_id: 'MAT008', turma_id: 'TUR003', data_aula: new Date('2025-03-03'), presente: false, justificado: false },
  { matricula_id: 'MAT008', turma_id: 'TUR003', data_aula: new Date('2025-03-10'), presente: true,  justificado: false },
  { matricula_id: 'MAT008', turma_id: 'TUR003', data_aula: new Date('2025-03-17'), presente: false, justificado: false },
  { matricula_id: 'MAT008', turma_id: 'TUR003', data_aula: new Date('2025-03-24'), presente: true,  justificado: false },
  { matricula_id: 'MAT009', turma_id: 'TUR003', data_aula: new Date('2025-03-03'), presente: true,  justificado: false },
  { matricula_id: 'MAT009', turma_id: 'TUR003', data_aula: new Date('2025-03-10'), presente: true,  justificado: false },
  { matricula_id: 'MAT009', turma_id: 'TUR003', data_aula: new Date('2025-03-17'), presente: true,  justificado: false },
  { matricula_id: 'MAT009', turma_id: 'TUR003', data_aula: new Date('2025-03-24'), presente: false, justificado: false },

  // TUR002 — aulas de fevereiro/2025
  { matricula_id: 'MAT004', turma_id: 'TUR002', data_aula: new Date('2025-02-05'), presente: true,  justificado: false },
  { matricula_id: 'MAT004', turma_id: 'TUR002', data_aula: new Date('2025-02-12'), presente: true,  justificado: false },
  { matricula_id: 'MAT004', turma_id: 'TUR002', data_aula: new Date('2025-02-19'), presente: false, justificado: false },
  { matricula_id: 'MAT005', turma_id: 'TUR002', data_aula: new Date('2025-02-05'), presente: true,  justificado: false },
  { matricula_id: 'MAT005', turma_id: 'TUR002', data_aula: new Date('2025-02-12'), presente: false, justificado: true  },
  { matricula_id: 'MAT005', turma_id: 'TUR002', data_aula: new Date('2025-02-19'), presente: true,  justificado: false },
]);

// ─────────────────────────────────────────────
// CONSULTAS DE EXEMPLO
// ─────────────────────────────────────────────

// 1. Total de matrículas por situação
const matriculasPorSituacao = db.getCollection('matriculas').aggregate([
  { $group: { _id: '$situacao', total: { $sum: 1 } } },
  { $sort: { total: -1 } }
]).toArray();
console.log('=== Matrículas por situação ===');
console.log(JSON.stringify(matriculasPorSituacao, null, 2));

// 2. Percentual de aprovação por turma (via notas)
const aprovacaoPorTurma = db.getCollection('notas').aggregate([
  {
    $lookup: {
      from: 'matriculas',
      localField: 'matricula_id',
      foreignField: '_id',
      as: 'matricula'
    }
  },
  { $unwind: '$matricula' },
  {
    $group: {
      _id: '$matricula.turma_id',
      total: { $sum: 1 },
      aprovados: { $sum: { $cond: [{ $eq: ['$situacao', 'Aprovado'] }, 1, 0] } }
    }
  },
  {
    $project: {
      turma_id: '$_id',
      total: 1,
      aprovados: 1,
      percentual_aprovacao: {
        $round: [{ $multiply: [{ $divide: ['$aprovados', '$total'] }, 100] }, 1]
      }
    }
  },
  { $sort: { percentual_aprovacao: -1 } }
]).toArray();
console.log('=== % Aprovação por turma ===');
console.log(JSON.stringify(aprovacaoPorTurma, null, 2));

// 3. Frequência por aluno na TUR003
const frequenciaTUR003 = db.getCollection('frequencias').aggregate([
  { $match: { turma_id: 'TUR003' } },
  {
    $group: {
      _id: '$matricula_id',
      total_aulas: { $sum: 1 },
      presencas: { $sum: { $cond: ['$presente', 1, 0] } }
    }
  },
  {
    $project: {
      matricula_id: '$_id',
      total_aulas: 1,
      presencas: 1,
      frequencia_pct: {
        $round: [{ $multiply: [{ $divide: ['$presencas', '$total_aulas'] }, 100] }, 1]
      }
    }
  }
]).toArray();
console.log('=== Frequência TUR003 ===');
console.log(JSON.stringify(frequenciaTUR003, null, 2));

// 4. Alunos com nota final abaixo de 6 (risco de reprovação)
const alunosEmRisco = db.getCollection('notas').aggregate([
  { $match: { nota_final: { $lt: 6 } } },
  {
    $lookup: {
      from: 'matriculas',
      localField: 'matricula_id',
      foreignField: '_id',
      as: 'matricula'
    }
  },
  { $unwind: '$matricula' },
  {
    $lookup: {
      from: 'alunos',
      localField: 'matricula.aluno_id',
      foreignField: '_id',
      as: 'aluno'
    }
  },
  { $unwind: '$aluno' },
  {
    $project: {
      _id: 0,
      aluno: '$aluno.nome',
      turma_id: '$matricula.turma_id',
      disciplina_id: 1,
      nota_final: 1,
      situacao: 1
    }
  }
]).toArray();
console.log('=== Alunos em risco (nota < 6) ===');
console.log(JSON.stringify(alunosEmRisco, null, 2));

// 5. Cursos com mais matrículas ativas
const matriculasPorCurso = db.getCollection('matriculas').aggregate([
  { $match: { situacao: 'Matriculado' } },
  {
    $lookup: {
      from: 'turmas',
      localField: 'turma_id',
      foreignField: '_id',
      as: 'turma'
    }
  },
  { $unwind: '$turma' },
  {
    $lookup: {
      from: 'cursos',
      localField: 'turma.curso_id',
      foreignField: '_id',
      as: 'curso'
    }
  },
  { $unwind: '$curso' },
  {
    $group: {
      _id: '$curso.nome',
      total_matriculados: { $sum: 1 }
    }
  },
  { $sort: { total_matriculados: -1 } }
]).toArray();
console.log('=== Matrículas ativas por curso ===');
console.log(JSON.stringify(matriculasPorCurso, null, 2));
