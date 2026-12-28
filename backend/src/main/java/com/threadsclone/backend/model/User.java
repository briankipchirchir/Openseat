package com.threadsclone.backend.model;

import jakarta.persistence.*;
import org.hibernate.annotations.ColumnDefault;

@Entity
@Table(name = "app_user", uniqueConstraints = @UniqueConstraint(columnNames = "username"))
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String username;

    // NOTE: stored as plain text for this clone/demo only.
    // Before any real users touch this, switch to a hashed password
    // (e.g. Spring Security's BCryptPasswordEncoder) instead of raw text.
    @Column(nullable = false)
    private String password;

    // No signup flow sets this — it's only ever flipped to true by editing the row
    // directly in Supabase's table editor, which is the whole point of this approach.
    // @ColumnDefault ensures the schema migration backfills existing rows with false
    // instead of failing or leaving nulls.
    @Column(nullable = false)
    @ColumnDefault("false")
    private boolean admin = false;

    public User() {}

    public User(String username, String password) {
        this.username = username;
        this.password = password;
    }

    public Long getId() { return id; }
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public boolean isAdmin() { return admin; }
    public void setAdmin(boolean admin) { this.admin = admin; }
}
