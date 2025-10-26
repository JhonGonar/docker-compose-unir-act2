FROM alpine:3.19


LABEL maintainer="Jhon Gonzalez <jhon@example.com>"

RUN apk add --no-cache sqlite sqlite-dev bash

WORKDIR /data

# copy schema
COPY init.sql /docker-entrypoint-initdb.d/init.sql

# entrypoint script: create db if not exists, then sleep to keep container alive
COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

VOLUME ["/data"]

EXPOSE 0

ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]
