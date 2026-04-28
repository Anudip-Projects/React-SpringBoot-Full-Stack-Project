package in.aachal.entity;

import java.time.Instant;

import javax.persistence.*;
import javax.validation.constraints.*;

import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import lombok.Data;

@Entity
@Data
@EntityListeners(AuditingEntityListener.class)
public class AdminRegister {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private int id;

    @Column(nullable = false, unique = true)
    @Size(min = 3, max = 50, message = "Username should be between 3 to 50 characters")
    @NotBlank(message = "Username is mandatory")
    private String userName;

    @Column(nullable = false, unique = true)
    @Email(message = "Email should be valid")
    @NotBlank(message = "Email is mandatory")
    private String userEmail;

    @NotBlank(message = "Password is mandatory")
    @Pattern(
        regexp = "^(?=.*[A-Z])(?=.*[a-z])(?=.*\\d).{8,}$",
        message = "Password must be at least 8 characters, contain one uppercase, one lowercase, and one digit"
    )
    private String password;

    @Transient
    @NotBlank(message = "Confirm Password is mandatory")
    private String confirmPassword;

    private String role;

    @CreatedDate
    private Instant createdAt;

    @LastModifiedDate
    private Instant updatedAt;
}