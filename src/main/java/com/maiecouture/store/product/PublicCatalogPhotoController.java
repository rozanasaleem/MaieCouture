package com.maiecouture.store.product;

import java.time.Duration;
import java.util.UUID;
import org.springframework.http.CacheControl;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
class PublicCatalogPhotoController {

    private final CatalogPhotoService photos;

    PublicCatalogPhotoController(CatalogPhotoService photos) {
        this.photos = photos;
    }

    @GetMapping(value = "/public/catalog-photos/{id}.jpg", produces = MediaType.IMAGE_JPEG_VALUE)
    ResponseEntity<byte[]> getPhoto(@PathVariable UUID id) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.maxAge(Duration.ofDays(365)).cachePublic().immutable())
                .contentType(MediaType.IMAGE_JPEG)
                .body(photos.get(id));
    }
}
