FROM eclipse-temurin:21-jdk
WORKDIR /app
COPY . /app
RUN chmod +x mvnw || true
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*
EXPOSE 8080
CMD ["./mvnw", "spring-boot:run"]
