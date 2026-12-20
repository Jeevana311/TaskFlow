FROM maven:3.9.9-eclipse-temurin-17 AS build

WORKDIR /workspace
COPY pom.xml .
COPY src ./src
RUN mvn -B -DskipTests package

FROM eclipse-temurin:17-jre

WORKDIR /app
RUN groupadd --system spring && useradd --system --gid spring spring
COPY --from=build --chown=spring:spring /workspace/target/taskflow-backend-1.0.0.jar /app/app.jar

USER spring
EXPOSE 10000
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
