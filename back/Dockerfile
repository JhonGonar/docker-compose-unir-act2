
FROM golang:1.23-alpine

LABEL stage="builder"


WORKDIR /src

COPY go.mod ./

RUN go get modernc.org/sqlite@latest && go mod tidy


COPY . .

WORKDIR /src/cmd/app
RUN CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -o /bin/app


FROM gcr.io/distroless/static:nonroot


LABEL maintainer="Jhon Gonzalez <jhon@example.com>"
LABEL version="1.0"

COPY --from=0 /bin/app /bin/app

EXPOSE 8080
ENV PORT=8080
ENV DB_PATH=/data/app.db


USER nonroot:nonroot
ENTRYPOINT ["/bin/app"]

