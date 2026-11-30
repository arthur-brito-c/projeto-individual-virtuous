


CREATE DATABASE Virtuous;
USE Virtuous;



CREATE TABLE usuario (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nome VARCHAR(80) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,      
  senha VARCHAR(255) NOT NULL,           
  familiaridade VARCHAR(15) NOT NULL,
  instrumento VARCHAR(20) NOT NULL DEFAULT 'nenhum',
  dt_cadastro DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT chk_familiaridade
    CHECK (familiaridade IN ('nenhum','iniciante', 'ocasional', 'conhecedor')),
  CONSTRAINT chk_instrumento
    CHECK (instrumento IN ('nenhum', 'piano', 'violino', 'violoncelo', 'flauta', 'harpa', 'outro'))
);


CREATE TABLE compositor (
  id INT PRIMARY KEY,
  nome VARCHAR(80) NOT NULL
);


CREATE TABLE quiz (
  id INT PRIMARY KEY,
  titulo VARCHAR(80) NOT NULL,
  tipo VARCHAR(15) NOT NULL,
  CONSTRAINT chk_tipo CHECK (tipo IN ('conhecimento', 'afinidade'))
);


CREATE TABLE tentativa (
  id INT PRIMARY KEY AUTO_INCREMENT,
  fk_usuario INT NOT NULL,
  fk_quiz INT NOT NULL,
  pontuacao INT NULL,
  fk_compositor INT NULL,
  dt_tentativa DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (fk_usuario) REFERENCES usuario(id),
  FOREIGN KEY (fk_quiz) REFERENCES quiz(id),
  FOREIGN KEY (fk_compositor) REFERENCES compositor(id)
);


CREATE TABLE resposta (
  fk_tentativa INT NOT NULL,
  num_pergunta INT NOT NULL,
  acertou TINYINT NOT NULL,                -- 1 = acertou, 0 = errou
  PRIMARY KEY (fk_tentativa, num_pergunta),
  FOREIGN KEY (fk_tentativa) REFERENCES tentativa(id),
  CONSTRAINT chk_acertou CHECK (acertou IN (0, 1))
);




INSERT INTO compositor (id, nome) VALUES
  (1, 'Ludwig van Beethoven'),
  (2, 'Frédéric Chopin'),
  (3, 'Wolfgang Amadeus Mozart'),
  (4, 'Antonio Vivaldi'),
  (5, 'Franz Liszt'),
  (6, 'Sergei Rachmaninoff');

INSERT INTO quiz (id, titulo, tipo) VALUES
  (1, 'Conhecimentos gerais', 'conhecimento'),
  (2, 'Qual o seu compositor interior?', 'afinidade');