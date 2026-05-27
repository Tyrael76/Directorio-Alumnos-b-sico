package com.proyecto.escuela.controlers;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import com.proyecto.escuela.Repositorios.Repo_Alumno;
import com.proyecto.escuela.entity.Alumno;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/alumnos")
public class AlumnoController {
    @Autowired
    private Repo_Alumno repositorio;
    //Mostrar todo
    @GetMapping
    public List<Alumno> listar() {
        return repositorio.findAll();
    }
    //Insertar o actualizar
    @PostMapping
    public Alumno insertar(@RequestBody Alumno alumno){
        return repositorio.save(alumno);
    }
    //Buscar
    @GetMapping("/{id}")
    public Alumno buscar(@PathVariable int id){
        return repositorio.findById(id).orElse(null);
    }
    //Eliminar
    @DeleteMapping("/{id}")
    public void borrar(@PathVariable int id){
        repositorio.deleteById(id);
    }
}
