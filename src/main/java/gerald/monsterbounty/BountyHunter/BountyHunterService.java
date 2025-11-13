package gerald.monsterbounty.BountyHunter;

import gerald.monsterbounty.BountyHunter.dto.BountyHunterRequest;
import gerald.monsterbounty.BountyHunter.dto.BountyHunterResponse;
import gerald.monsterbounty.BountyHunter.repository.BountyHunterRepository;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.stream.Collectors;

@Service
public class BountyHunterService {

    private final BountyHunterRepository repository;

    public BountyHunterService(BountyHunterRepository repository) {
        this.repository = repository;
    }

    // --- GET ALL ---
    public List<BountyHunterResponse> getAllBountyHunters() {
        return repository.findAll()
                .stream()
                .map(BountyHunterResponse::fromEntity)
                .collect(Collectors.toList());
    }

    // --- GET BY ID ---
    public BountyHunterResponse getById(Integer id) {
        BountyHunter hunter = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Hunter not found"));
        return BountyHunterResponse.fromEntity(hunter);
    }

    // --- ADD NEW ---
    public BountyHunterResponse addBountyHunter(BountyHunterRequest request) throws IOException {
        BountyHunter hunter = new BountyHunter();
        hunter.setName(request.getName());
        hunter.setAge(request.getAge());
        hunter.setWeapon(request.getWeapon());
        hunter.setExperience(request.getExperience());
        hunter.setImageUrl(request.getImageUrl());


        repository.save(hunter);
        return BountyHunterResponse.fromEntity(hunter);
    }

    // --- UPDATE EXISTING ---
    public BountyHunterResponse updateBountyHunter(Integer id, BountyHunterRequest request) {
        BountyHunter hunter = repository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Hunter not found"));

        hunter.setName(request.getName());
        hunter.setAge(request.getAge());
        hunter.setWeapon(request.getWeapon());
        hunter.setExperience(request.getExperience());
        hunter.setImageUrl(request.getImageUrl());


        repository.save(hunter);
        return BountyHunterResponse.fromEntity(hunter);
    }

    // --- DELETE ---
    public void deleteBountyHunter(Integer id) {
        repository.deleteById(id);
    }


}
