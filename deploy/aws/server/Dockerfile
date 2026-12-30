# Twenty with our front end in place of the one in the image.
ARG TWENTY
FROM twentycrm/twenty:${TWENTY}
USER root
RUN rm -rf /app/packages/twenty-server/dist/front
COPY --chown=1000:1000 front/ /app/packages/twenty-server/dist/front/
USER 1000
