package com.maiecouture.store.product;

import com.maiecouture.store.common.ResourceNotFoundException;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.UUID;
import javax.imageio.ImageIO;
import javax.imageio.stream.MemoryCacheImageInputStream;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
class CatalogPhotoService {

    private final JdbcTemplate database;

    CatalogPhotoService(JdbcTemplate database) {
        this.database = database;
    }

    String store(MultipartFile file) {
        byte[] image = readJpeg(file);
        UUID id = UUID.randomUUID();
        database.update("INSERT INTO catalog_photo_uploads (id, content) VALUES (?, ?)", id, image);
        return "/api/v1/public/catalog-photos/" + id + ".jpg";
    }

    byte[] get(UUID id) {
        return database.query("SELECT content FROM catalog_photo_uploads WHERE id = ?",
                        (row, index) -> row.getBytes("content"), id)
                .stream().findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Photo not found"));
    }

    private byte[] readJpeg(MultipartFile file) {
        if (file.isEmpty() || file.getSize() > 1_000_000) {
            throw new IllegalArgumentException("Each prepared photo must be under 1 MB.");
        }

        try (var source = file.getInputStream(); var input = new MemoryCacheImageInputStream(source)) {
            var readers = ImageIO.getImageReaders(input);
            if (!readers.hasNext()) throw new IllegalArgumentException("Upload a valid photo.");
            var reader = readers.next();
            try {
                reader.setInput(input);
                if (!reader.getFormatName().equalsIgnoreCase("JPEG")
                        || reader.getWidth(0) > 1600 || reader.getHeight(0) > 1600) {
                    throw new IllegalArgumentException("Prepared photos must be JPEG and at most 1600 pixels per side.");
                }
                var output = new ByteArrayOutputStream();
                ImageIO.write(reader.read(0), "jpeg", output);
                return output.toByteArray();
            } finally {
                reader.dispose();
            }
        } catch (IOException ex) {
            throw new IllegalArgumentException("The photo could not be read.", ex);
        }
    }
}
