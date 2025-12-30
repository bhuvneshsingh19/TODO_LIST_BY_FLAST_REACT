import pytest
from app import create_app, db
from models import Task, Comment

@pytest.fixture
def client():
    app = create_app(testing=True)
    with app.test_client() as client:
        with app.app_context():
            db.create_all()
            # Seed a task for testing
            t = Task(title="Initial Task")
            db.session.add(t)
            db.session.commit()
        yield client

def test_edit_comment(client):
    # Add a comment first
    client.post('/api/tasks/1/comments', json={'content': 'Old Content'})
    
    # Update it
    response = client.put('/api/comments/1', json={'content': 'Updated Content'})
    assert response.status_code == 200
    assert response.json['content'] == 'Updated Content'

def test_delete_comment(client):
    client.post('/api/tasks/1/comments', json={'content': 'Delete Me'})
    response = client.delete('/api/comments/1')
    assert response.status_code == 204
    
    # Verify it's gone
    check = client.get('/api/tasks')
    assert len(check.json[0]['comments']) == 0