package gerald.monsterbounty;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.CrossOrigin;

// Add this annotation above your controller class
@CrossOrigin(origins = "http://localhost:5173")


@SpringBootApplication

public class MonsterBountyApplication {

    public static void main(String[] args) {
        SpringApplication.run(MonsterBountyApplication.class, args);
    }

}
