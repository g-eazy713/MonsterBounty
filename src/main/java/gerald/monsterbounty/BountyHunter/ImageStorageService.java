package gerald.monsterbounty.BountyHunter;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

@Service
public class ImageStorageService {

    private static final Logger logger = LoggerFactory.getLogger(ImageStorageService.class);
    private final String storageFolder = "bounty_hunter_images";

    public ImageStorageService() {
        try {
            Path storagePath = Paths.get(storageFolder);
            if (!Files.exists(storagePath)) {
                Files.createDirectories(storagePath);
                logger.info("Created image storage folder at {}", storageFolder);
            }
        } catch (IOException e) {
            logger.error("Failed to create image storage folder", e);
        }
    }

    public String storeImage(MultipartFile file) throws IOException {
        if (file == null || file.isEmpty()) {
            return null; // image is optional
        }

        String extension = getFileExtension(file.getOriginalFilename());
        String filename = UUID.randomUUID() + "." + extension;
        Path destinationPath = Paths.get(storageFolder).resolve(filename);
        Files.copy(file.getInputStream(), destinationPath);
        logger.info("Stored image at {}", destinationPath.toString());

        return destinationPath.toString(); // save relative path
    }

    private String getFileExtension(String filename) {
        if (filename == null) return "";
        int dotIndex = filename.lastIndexOf('.');
        return dotIndex == -1 ? "" : filename.substring(dotIndex + 1);
    }
}
