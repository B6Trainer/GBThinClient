#!/bin/bash
source ./constants.sh

cd $DOCKER_HOME

echo "########################   Stopping the Core Containers  ###################################"
echo "Current Directory: $(pwd)"

docker-compose -p prd-app --env-file .env.prd -f docker-compose-app.yml down

echo "########################   List of Networks  ###################################"
docker network ls
echo "########################   Stopping Core Containers Finished  ###################################"

cd $STARTUPSCRIPTS_HOME

docker ps

