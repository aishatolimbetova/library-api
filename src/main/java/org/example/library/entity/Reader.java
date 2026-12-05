package org.example.library.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "readers")
@Getter @Setter @NoArgsConstructor
public class Reader {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false)
    private String fullName;
    @Column(nullable = false, unique = true)
    private String email;
    private String phone;
}