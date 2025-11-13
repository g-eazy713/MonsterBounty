package gerald.monsterbounty.BountyHunter.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BountyHunterRequest {
    private String name;
    private Integer age;
    private String weapon;
    private String experience;
    private String imageUrl;

}
