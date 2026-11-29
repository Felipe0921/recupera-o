CREATE DATABASE CatalogoFilmes;
GO

USE CatalogoFilmes;
GO

-- Tabela de gêneros
CREATE TABLE Generos (
    id_genero INT IDENTITY(1,1) PRIMARY KEY,
    nome VARCHAR(50) NOT NULL UNIQUE
);

-- Tabela de filmes
CREATE TABLE Filmes (
    id_filme INT IDENTITY(1,1) PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    ano INT NOT NULL,
    id_genero INT NOT NULL,
    sinopse VARCHAR(MAX),
    poster VARCHAR(500),

    FOREIGN KEY (id_genero)
    REFERENCES Generos(id_genero)
);

-- Tabela de favoritos
CREATE TABLE Favoritos (
    id_favorito INT IDENTITY(1,1) PRIMARY KEY,
    id_filme INT NOT NULL,

    FOREIGN KEY (id_filme)
    REFERENCES Filmes(id_filme),

    UNIQUE (id_filme)
);