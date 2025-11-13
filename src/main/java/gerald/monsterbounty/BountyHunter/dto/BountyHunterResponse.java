package gerald.monsterbounty.BountyHunter.dto;

import gerald.monsterbounty.BountyHunter.BountyHunter;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.time.Instant;

@Builder
@Getter
@Setter
public class BountyHunterResponse {
    private Integer id;
    private String name;
    private Integer age;
    private String weapon;
    private String experience;
    private String imageUrl;
    private Instant createdAt;

    public static BountyHunterResponse fromEntity(BountyHunter hunter) {
        if (hunter == null) return null;

        return BountyHunterResponse.builder()
                .id(hunter.getId())
                .name(hunter.getName())
                .age(hunter.getAge())
                .weapon(hunter.getWeapon())
                .experience(hunter.getExperience())
                .imageUrl(hunter.getImageUrl()) // <-- make sure this is coming from DB
                .createdAt(hunter.getCreatedAt())
                .build();
    }
}
