-- MySQL Workbench Forward Engineering

SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0;
SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0;
SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

-- -----------------------------------------------------
-- Schema mydb
-- -----------------------------------------------------
-- -----------------------------------------------------
-- Schema military_database
-- -----------------------------------------------------

-- -----------------------------------------------------
-- Schema military_database
-- -----------------------------------------------------
CREATE SCHEMA IF NOT EXISTS `military_database` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci ;
USE `military_database` ;

-- -----------------------------------------------------
-- Table `military_database`.`permisos`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `military_database`.`permisos` (
  `idPermisos` INT NOT NULL AUTO_INCREMENT,
  `NivelPermisos` VARCHAR(255) NOT NULL,
  PRIMARY KEY (`idPermisos`),
  UNIQUE INDEX `idPermisos_UNIQUE` (`idPermisos` ASC) VISIBLE)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `military_database`.`grado`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `military_database`.`grado` (
  `idGrado` INT NOT NULL AUTO_INCREMENT,
  `AbreviaturaGrado` VARCHAR(255) NOT NULL,
  `NombreGrado` VARCHAR(255) NOT NULL,
  `Permisos_idPermisos` INT NOT NULL,
  PRIMARY KEY (`idGrado`, `Permisos_idPermisos`),
  INDEX `fk_grado_Permisos1_idx` (`Permisos_idPermisos` ASC) VISIBLE,
  CONSTRAINT `fk_grado_permisos_idpermisos`
    FOREIGN KEY (`Permisos_idPermisos`)
    REFERENCES `military_database`.`permisos` (`idPermisos`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `military_database`.`brigada`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `military_database`.`brigada` (
  `idBrigada` INT NOT NULL AUTO_INCREMENT,
  `NombreBrigada` VARCHAR(255) NOT NULL,
  PRIMARY KEY (`idBrigada`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `military_database`.`unidad`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `military_database`.`unidad` (
  `idUnidad` INT NOT NULL AUTO_INCREMENT,
  `NombreUnidad` VARCHAR(255) NOT NULL,
  PRIMARY KEY (`idUnidad`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `military_database`.`usuariomilitar`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `military_database`.`usuariomilitar` (
  `CedulaUsuarioMilitar` INT NOT NULL,
  `ApellidoUsuarioMilitar` VARCHAR(255) NOT NULL,
  `NombresUsuarios` VARCHAR(255) NOT NULL,
  `CorreoUsuarioMilitar` VARCHAR(255) NOT NULL,
  `FotoUsuarioMilitar` BLOB NOT NULL,
  `EstadoInterno` TINYINT NOT NULL DEFAULT '0',
  `EstadoUsuario` TINYINT NOT NULL DEFAULT '0',
  `Grado_idGrado` INT NOT NULL,
  `brigada_idBrigada` INT NOT NULL,
  `unidad_idUnidad` INT NOT NULL,
  PRIMARY KEY (`CedulaUsuarioMilitar`, `Grado_idGrado`, `brigada_idBrigada`, `unidad_idUnidad`),
  UNIQUE INDEX `CedulaUsuario_UNIQUE` (`CedulaUsuarioMilitar` ASC) VISIBLE,
  INDEX `fk_Usuario_Grado_idx` (`Grado_idGrado` ASC) VISIBLE,
  INDEX `fk_usuariomilitar_brigada1_idx` (`brigada_idBrigada` ASC) VISIBLE,
  INDEX `fk_usuariomilitar_unidad1_idx` (`unidad_idUnidad` ASC) VISIBLE,
  CONSTRAINT `fk_usuarioMilitar_grado_idgrado`
    FOREIGN KEY (`Grado_idGrado`)
    REFERENCES `military_database`.`grado` (`idGrado`),
  CONSTRAINT `fk_usuariomilitar_brigada1`
    FOREIGN KEY (`brigada_idBrigada`)
    REFERENCES `military_database`.`brigada` (`idBrigada`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_usuariomilitar_unidad1`
    FOREIGN KEY (`unidad_idUnidad`)
    REFERENCES `military_database`.`unidad` (`idUnidad`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `military_database`.`2facodigos`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `military_database`.`2facodigos` (
  `id2FACodigos` INT NOT NULL AUTO_INCREMENT,
  `2FACodigos` VARCHAR(255) NOT NULL,
  `Expiracion` TIMESTAMP NOT NULL,
  `Usuario_CedulaUsuario` INT NOT NULL,
  PRIMARY KEY (`id2FACodigos`, `Usuario_CedulaUsuario`),
  UNIQUE INDEX `id2FACodigos_UNIQUE` (`id2FACodigos` ASC) VISIBLE,
  INDEX `fk_2FACodigos_Usuario1_idx` (`Usuario_CedulaUsuario` ASC) VISIBLE,
  CONSTRAINT `fk_2facodigos_usuario_cedulausuario`
    FOREIGN KEY (`Usuario_CedulaUsuario`)
    REFERENCES `military_database`.`usuariomilitar` (`CedulaUsuarioMilitar`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `military_database`.`nivelacceso`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `military_database`.`nivelacceso` (
  `idNivelAcceso` INT NOT NULL AUTO_INCREMENT,
  `NombreAcceso` VARCHAR(255) NOT NULL,
  PRIMARY KEY (`idNivelAcceso`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `military_database`.`accesousuario`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `military_database`.`accesousuario` (
  `idAccesoUsuario` INT NOT NULL AUTO_INCREMENT,
  `Usuario_CedulaUsuario` INT NOT NULL,
  `NivelAcceso_idNivelAcceso` INT NOT NULL,
  PRIMARY KEY (`idAccesoUsuario`, `Usuario_CedulaUsuario`, `NivelAcceso_idNivelAcceso`),
  INDEX `fk_AccesoUsuario_Usuario1_idx` (`Usuario_CedulaUsuario` ASC) VISIBLE,
  INDEX `fk_AccesoUsuario_NivelAcceso1_idx` (`NivelAcceso_idNivelAcceso` ASC) VISIBLE,
  CONSTRAINT `fk_accesousuario_nivelacceso_idnivelacceso`
    FOREIGN KEY (`NivelAcceso_idNivelAcceso`)
    REFERENCES `military_database`.`nivelacceso` (`idNivelAcceso`),
  CONSTRAINT `fk_accesousuario_usuario_cedulausuario`
    FOREIGN KEY (`Usuario_CedulaUsuario`)
    REFERENCES `military_database`.`usuariomilitar` (`CedulaUsuarioMilitar`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `military_database`.`areavisita`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `military_database`.`areavisita` (
  `idAreaVisita` INT NOT NULL AUTO_INCREMENT,
  `NombreArea` VARCHAR(255) NOT NULL,
  PRIMARY KEY (`idAreaVisita`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `military_database`.`credencialesusuario`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `military_database`.`credencialesusuario` (
  `idCredencialesUsuario` INT NOT NULL,
  `CntUser_AsignedHS` VARCHAR(255) NOT NULL,
  `Usuario_CedulaUsuario` INT NOT NULL,
  PRIMARY KEY (`idCredencialesUsuario`, `Usuario_CedulaUsuario`),
  INDEX `fk_CredencialesUsuario_Usuario1_idx` (`Usuario_CedulaUsuario` ASC) VISIBLE,
  CONSTRAINT `fk_credencialesusuario_usuario_cedulausuario`
    FOREIGN KEY (`Usuario_CedulaUsuario`)
    REFERENCES `military_database`.`usuariomilitar` (`CedulaUsuarioMilitar`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `military_database`.`evento`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `military_database`.`evento` (
  `idEvento` INT NOT NULL,
  `NombreEvento` VARCHAR(45) NOT NULL,
  `Descripcion` VARCHAR(45) NULL DEFAULT NULL,
  `FechaHoraEvento` DATETIME NOT NULL,
  `Estado` TINYINT NOT NULL DEFAULT '0',
  PRIMARY KEY (`idEvento`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `military_database`.`participantesreunion`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `military_database`.`participantesreunion` (
  `idParticipantesReunion` INT NOT NULL,
  `Evento_idEvento` INT NOT NULL,
  `usuarioMilitar_CedulaUsuarioMilitar` INT NOT NULL,
  PRIMARY KEY (`idParticipantesReunion`, `Evento_idEvento`, `usuarioMilitar_CedulaUsuarioMilitar`),
  INDEX `fk_ParticipantesReunion_Evento1_idx` (`Evento_idEvento` ASC) VISIBLE,
  INDEX `fk_ParticipantesReunion_usuarioMilitar1_idx` (`usuarioMilitar_CedulaUsuarioMilitar` ASC) VISIBLE,
  CONSTRAINT `fk_participantes_usuariomilitar`
    FOREIGN KEY (`usuarioMilitar_CedulaUsuarioMilitar`)
    REFERENCES `military_database`.`usuariomilitar` (`CedulaUsuarioMilitar`),
  CONSTRAINT `fk_ParticipantesReunion_evento_idevento`
    FOREIGN KEY (`Evento_idEvento`)
    REFERENCES `military_database`.`evento` (`idEvento`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `military_database`.`propositovisita`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `military_database`.`propositovisita` (
  `idPropositoVisita` INT NOT NULL AUTO_INCREMENT,
  `NombreProposito` VARCHAR(255) NOT NULL,
  PRIMARY KEY (`idPropositoVisita`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `military_database`.`usuarionomilitar`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `military_database`.`usuarionomilitar` (
  `CedulaUsuario` INT NOT NULL,
  `NombreUsuario` VARCHAR(255) NOT NULL,
  `ApellidosUsuario` VARCHAR(255) NOT NULL,
  PRIMARY KEY (`CedulaUsuario`),
  UNIQUE INDEX `CedulaUsuario_UNIQUE` (`CedulaUsuario` ASC) VISIBLE)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `military_database`.`registrousuario`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `military_database`.`registrousuario` (
  `idRegistroUsuario` INT NOT NULL,
  `FechaRegistroUsuario` DATETIME NOT NULL,
  `usuarionomilitar_CedulaUsuario` INT NOT NULL,
  `FotoRegistroUsuario` BLOB NOT NULL,
  `propositovisita_idPropositoVisita` INT NOT NULL,
  `areavisita_idAreaVisita` INT NOT NULL,
  PRIMARY KEY (`idRegistroUsuario`, `usuarionomilitar_CedulaUsuario`, `propositovisita_idPropositoVisita`, `areavisita_idAreaVisita`),
  INDEX `fk_RegistroUsuario_propositovisita1_idx` (`propositovisita_idPropositoVisita` ASC) VISIBLE,
  INDEX `fk_RegistroUsuario_areavisita1_idx` (`areavisita_idAreaVisita` ASC) VISIBLE,
  INDEX `fk_registrousuario_usuarionomilitar1_idx` (`usuarionomilitar_CedulaUsuario` ASC) VISIBLE,
  CONSTRAINT `fk_RegistroUsuario_areavisita_idareavisita`
    FOREIGN KEY (`areavisita_idAreaVisita`)
    REFERENCES `military_database`.`areavisita` (`idAreaVisita`),
  CONSTRAINT `fk_RegistroUsuario_propositovisita_idpropositovisita`
    FOREIGN KEY (`propositovisita_idPropositoVisita`)
    REFERENCES `military_database`.`propositovisita` (`idPropositoVisita`),
  CONSTRAINT `fk_registrousuario_usuarionomilitar1`
    FOREIGN KEY (`usuarionomilitar_CedulaUsuario`)
    REFERENCES `military_database`.`usuarionomilitar` (`CedulaUsuario`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `military_database`.`registrousuariomilitar`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `military_database`.`registrousuariomilitar` (
  `idRegistroUsuario` INT NOT NULL AUTO_INCREMENT,
  `FechaHoraRegistro` VARCHAR(255) NOT NULL,
  `DescripcionRegistro` VARCHAR(255) NOT NULL,
  `FotoRegistro` BLOB NOT NULL,
  `Usuario_CedulaUsuario` INT NOT NULL,
  `AreaVisita_idAreaVisita` INT NOT NULL,
  `PropositoVisita_idPropositoVisita` INT NOT NULL,
  PRIMARY KEY (`idRegistroUsuario`, `Usuario_CedulaUsuario`, `AreaVisita_idAreaVisita`, `PropositoVisita_idPropositoVisita`),
  UNIQUE INDEX `idRegistroUsuario_UNIQUE` (`idRegistroUsuario` ASC) VISIBLE,
  INDEX `fk_RegistroUsuario_Usuario1_idx` (`Usuario_CedulaUsuario` ASC) VISIBLE,
  INDEX `fk_RegistroUsuario_AreaVisita1_idx` (`AreaVisita_idAreaVisita` ASC) VISIBLE,
  INDEX `fk_RegistroUsuario_PropositoVisita1_idx` (`PropositoVisita_idPropositoVisita` ASC) VISIBLE,
  CONSTRAINT `fk_registrousuariomilitar_areavisita_idareavisita`
    FOREIGN KEY (`AreaVisita_idAreaVisita`)
    REFERENCES `military_database`.`areavisita` (`idAreaVisita`),
  CONSTRAINT `fk_registrousuariomilitar_propositovisita_idpropositovisita`
    FOREIGN KEY (`PropositoVisita_idPropositoVisita`)
    REFERENCES `military_database`.`propositovisita` (`idPropositoVisita`),
  CONSTRAINT `fk_registrousuariomilitar_usuario_cedulausuario`
    FOREIGN KEY (`Usuario_CedulaUsuario`)
    REFERENCES `military_database`.`usuariomilitar` (`CedulaUsuarioMilitar`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `military_database`.`salidausuario`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `military_database`.`salidausuario` (
  `idSalidaUsuario` INT NOT NULL AUTO_INCREMENT,
  `FechaHoraSalidaUsuario` DATETIME NOT NULL,
  `FotoSalidaUsuario` VARCHAR(255) NOT NULL,
  `RegistroUsuario_idRegistroUsuario` INT NOT NULL,
  PRIMARY KEY (`idSalidaUsuario`, `RegistroUsuario_idRegistroUsuario`),
  UNIQUE INDEX `idSalidaUsuario_UNIQUE` (`idSalidaUsuario` ASC) VISIBLE,
  INDEX `fk_SalidaUsuario_RegistroUsuario1_idx` (`RegistroUsuario_idRegistroUsuario` ASC) VISIBLE,
  CONSTRAINT `fk_SalidaUsuario_registrousuario_idregistrousuario`
    FOREIGN KEY (`RegistroUsuario_idRegistroUsuario`)
    REFERENCES `military_database`.`registrousuario` (`idRegistroUsuario`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `military_database`.`salidausuariomilitar`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `military_database`.`salidausuariomilitar` (
  `idsalidausuariomilitar` INT NOT NULL AUTO_INCREMENT,
  `FechaHoraSalida` VARCHAR(255) NOT NULL,
  `registrousuariomilitar_idRegistroUsuario` INT NOT NULL,
  PRIMARY KEY (`idsalidausuariomilitar`, `registrousuariomilitar_idRegistroUsuario`),
  INDEX `fk_salidausuariomilitar_registrousuariomilitar1_idx` (`registrousuariomilitar_idRegistroUsuario` ASC) VISIBLE,
  CONSTRAINT `fk_salidausuariomilitar_registrousuariomilitar_idregistrousuario`
    FOREIGN KEY (`registrousuariomilitar_idRegistroUsuario`)
    REFERENCES `military_database`.`registrousuariomilitar` (`idRegistroUsuario`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


SET SQL_MODE=@OLD_SQL_MODE;
SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS;
SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS;
