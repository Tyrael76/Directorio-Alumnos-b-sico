package com.proyecto.escuela;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import com.proyecto.escuela.Repositorios.Repo_Alumno;
import com.proyecto.escuela.entity.Alumno;

@SpringBootApplication
public class EscuelaApplication implements CommandLineRunner {
	@Autowired
	private Repo_Alumno repositorio;
	public static void main(String[] args) {
		SpringApplication.run(EscuelaApplication.class, args);
	}
	@Override
	public void run(String... args) throws Exception{
		System.out.println("App iniciada");
		List<Alumno>alumno=repositorio.findAll();
		alumno.stream().forEach(System.out::println);
	}
}
