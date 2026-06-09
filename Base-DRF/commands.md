https://localhost:8000/

curl -X POST http://localhost:8000/todos/ -H "Content-Type: application/json" -d '{"owner_id": 1, "is_done": false, "title": "DRFの学習"}'

curl -X GET http://localhost:8000/todos/

curl -X PATCH http://localhost:8000/todos/1/ -H "Content-Type: application/json" -d '{"title": "CRUD"}'