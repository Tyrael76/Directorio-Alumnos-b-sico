package com.proyecto.escuela.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name="alumno")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Alumno {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name="idAlumno")
    private Integer idAlumno;
    @Column(name="nombre",length = 50, nullable = false)
    private String nombre;
    @Column(name="paterno",length = 50, nullable = false)
    private String paterno;
    @Column(name="materno",length = 50, nullable = false)
    private String materno;
    @Column(name="email",length = 150, nullable = false)
    private String email;
    @Column(name="matricula",length = 10, nullable = false)
    private String matricula;
    @Override
    public String toString(){
        return "Alumno{"+
        "id:"+idAlumno+
        ",Nombre:"+nombre+
        ",AP:"+paterno+
        ",AM:"+materno+
        ",email:"+email+
        ",matricula:"+matricula+"}";
    }
}

