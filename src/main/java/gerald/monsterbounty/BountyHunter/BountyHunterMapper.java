package gerald.monsterbounty.BountyHunter;

import gerald.monsterbounty.BountyHunter.dto.BountyHunterRequest;
import gerald.monsterbounty.BountyHunter.dto.BountyHunterResponse;
import org.springframework.stereotype.Component;

@Component
public class BountyHunterMapper {

    /** Map request DTO to entity */
    public BountyHunter toEntity(BountyHunterRequest request) {
        if (request == null) return null;

        return BountyHunter.builder()
                .name(request.getName())
                .age(request.getAge())
                .weapon(request.getWeapon())
                .experience(request.getExperience())
                // imageUrl is intentionally left null; will be set in service after upload
                .build();
    }

    /** Map entity to response DTO */
    public BountyHunterResponse toResponse(BountyHunter entity) {
        if (entity == null) return null;

        return BountyHunterResponse.builder()
                .id(entity.getId())
                .name(entity.getName())
                .age(entity.getAge())
                .weapon(entity.getWeapon())
                .experience(entity.getExperience())
                .imageUrl(entity.getImageUrl()) // set from entity
                .createdAt(entity.getCreatedAt()) // set automatically by Hibernate
                .build();
    }
}
