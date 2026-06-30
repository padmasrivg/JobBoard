import os
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
import django
django.setup()
from django.contrib.auth import get_user_model
User = get_user_model()

def create_user(email, full_name, role, password='Secret123'):
    u, created = User.objects.get_or_create(email=email, defaults={'full_name': full_name, 'role': role})
    u.full_name = full_name
    u.role = role
    u.set_password(password)
    u.save()
    print(f"Created/updated {email}")

create_user('employer@test.com', 'Employer Demo', 'employer')
create_user('seeker@test.com', 'Seeker Demo', 'job_seeker')
print('Done')
