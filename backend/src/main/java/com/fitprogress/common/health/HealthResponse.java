package com.fitprogress.common.health;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.Instant;

@Schema(description = "État de santé de l'API FitProgress")
public record HealthResponse(
        @Schema(description = "Statut du service", example = "UP")
        String status,
        @Schema(description = "Nom du service", example = "fitprogress-api")
        String service,
        @Schema(description = "Horodatage UTC de la vérification")
        Instant timestamp) {
}
