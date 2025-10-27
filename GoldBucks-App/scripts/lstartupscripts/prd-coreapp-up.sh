#!/bin/bash
source ./constants.sh

cd $DOCKER_HOME

echo "######################## Starting the Core Containers ###################################"
echo "Current Directory: $(pwd)"

echo "######################## Network Check  ###################################"
# Check if Container Network exists
if docker network inspect dashboard-net &> /dev/null; then
    echo "dashboard-net network already exists."
else
    echo "dashboard-net network does not exist. Creating network..."
    docker network create dashboard-net
fi

echo "######################## List of Network  ###################################"
docker network ls
echo "######################## End of Network List  ###################################"

docker-compose -p prd-app --env-file .env.prd -f docker-compose-app.yml up -d

echo "######################## Core Containers Startup complete  ###################################"
cd $STARTUPSCRIPTS_HOME

docker ps
