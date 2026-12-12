package com.maiecouture.store.product;

import jakarta.validation.Valid;
import java.util.ArrayList;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/admin/products")
public class AdminProductController {

    private final ProductService productService;
    private final CatalogPhotoService photos;

    public AdminProductController(ProductService productService, CatalogPhotoService photos) {
        this.productService = productService;
        this.photos = photos;
    }

    @GetMapping
    public List<ProductDetailResponse> getProducts() {
        return productService.getAllAdminProducts();
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    public ProductDetailResponse createProduct(@Valid @RequestBody ProductRequest request) {
        return productService.createProduct(request);
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public ProductDetailResponse createProductWithPhotos(
            @Valid @RequestPart("product") ProductRequest request,
            @RequestPart(value = "mainPhoto", required = false) MultipartFile mainPhoto,
            @RequestPart(value = "galleryPhotos", required = false) List<MultipartFile> galleryPhotos
    ) {
        if (galleryPhotos != null && galleryPhotos.size() > 5) {
            throw new IllegalArgumentException("Upload up to five gallery photos.");
        }

        String mainImage = mainPhoto == null ? request.mainImage() : photos.store(mainPhoto);
        if (mainImage == null || mainImage.isBlank()) {
            throw new IllegalArgumentException("Choose a main photo or enter its URL.");
        }
        var images = new ArrayList<ProductRequest.ProductImageRequest>();
        images.add(new ProductRequest.ProductImageRequest(mainImage, 1, null));
        if (galleryPhotos != null) {
            for (MultipartFile photo : galleryPhotos) {
                images.add(new ProductRequest.ProductImageRequest(photos.store(photo), images.size() + 1, null));
            }
        }
        if (request.images() != null) {
            for (var image : request.images()) {
                if (!image.imageUrl().equals(request.mainImage())) {
                    images.add(new ProductRequest.ProductImageRequest(image.imageUrl(), images.size() + 1, image.color()));
                }
            }
        }
        return productService.createProduct(new ProductRequest(
                request.name(), request.slug(), request.shortDescription(), request.fullDescription(),
                request.price(), request.salePrice(), request.currency(), mainImage, request.available(),
                request.published(), request.featured(), request.purchaseType(), request.productStatus(),
                request.madeToOrder(), request.leadTimeNote(), request.categoryId(), images, request.variants()));
    }

    @PutMapping("/{id}")
    public ProductDetailResponse updateProduct(@PathVariable Long id, @Valid @RequestBody ProductRequest request) {
        return productService.updateProduct(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
    }

    @PostMapping("/price-adjustment")
    public PriceAdjustmentResponse adjustPrices(@Valid @RequestBody PriceAdjustmentRequest request) {
        return productService.adjustPrices(request);
    }
}
