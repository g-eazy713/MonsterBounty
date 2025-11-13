package gerald.monsterbounty.BountyHunter;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.Instant;

@Builder
@Entity
@Table(name = "bounty_hunters")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BountyHunter {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;  // Primary key, maps to 'id' column

    private String name;
    private Integer age;
    private String weapon;
    private String experience;

    @Column(name = "image_url")
    private String imageUrl; // maps to 'image_url' in DB

    @CreationTimestamp
    private Instant createdAt;

    // path to uploaded image
}
