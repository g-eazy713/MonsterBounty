package gerald.monsterbounty.BountyHunter;

import gerald.monsterbounty.BountyHunter.dto.BountyHunterRequest;
import gerald.monsterbounty.BountyHunter.dto.BountyHunterResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.List;
import java.util.NoSuchElementException;

@RestController
@RequestMapping("/api/bountyhunters")
public class BountyHunterController {

    private final BountyHunterService service;

    public BountyHunterController(BountyHunterService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<List<BountyHunterResponse>> getAllHunters() {
        return ResponseEntity.ok(service.getAllBountyHunters());
    }

    @GetMapping("/{id}")
    public ResponseEntity<BountyHunterResponse> getHunterById(@PathVariable Integer id) {
        return ResponseEntity.ok(service.getById(id));
    }

    @PostMapping
    public ResponseEntity<BountyHunterResponse> addBountyHunter(@RequestBody BountyHunterRequest request) throws IOException {
    return ResponseEntity.status(HttpStatus.CREATED).body(service.addBountyHunter(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<BountyHunterResponse> updateBountyHunter(
            @PathVariable int id,
            @RequestBody BountyHunterRequest request) {

        try {
            BountyHunterResponse updated = service.updateBountyHunter(id, request);
            return ResponseEntity.ok(updated);

        } catch (NoSuchElementException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteHunter(@PathVariable Integer id) {
        service.deleteBountyHunter(id);
        return ResponseEntity.noContent().build();
    }
}
