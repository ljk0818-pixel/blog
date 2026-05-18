import re
import pytest

def validate_email(email):
    """
    이메일 유효성 검사 함수 (JS logic과 동일)
    """
    if not email:
        return False
    re_email = r'^[^\s@]+@[^\s@]+\.[^\s@]+$'
    return bool(re.match(re_email, email))

def validate_login_form(username, password):
    """
    로그인 폼 유효성 검사 로직
    """
    if not username or (not validate_email(username) and len(username) < 3):
        raise ValueError('올바른 이메일 또는 사용자 이름을 입력해주세요.')
    
    if not password or len(password) < 8:
        raise ValueError('비밀번호는 최소 8자 이상이어야 합니다.')
    
    return True

# --- Tests ---

def test_valid_email():
    assert validate_email("director@cinegravity.app") is True
    assert validate_email("test@example.com") is True

def test_invalid_email():
    assert validate_email("invalid-email") is False
    assert validate_email("@domain.com") is False
    assert validate_email("user@") is False

def test_valid_login_form():
    assert validate_login_form("director@cinegravity.app", "password123") is True
    assert validate_login_form("admin", "securepassword") is True

def test_invalid_login_form_username():
    with pytest.raises(ValueError, match='올바른 이메일 또는 사용자 이름을 입력해주세요.'):
        validate_login_form("ad", "password123")

def test_invalid_login_form_password():
    with pytest.raises(ValueError, match='비밀번호는 최소 8자 이상이어야 합니다.'):
        validate_login_form("director@cinegravity.app", "12345")

if __name__ == "__main__":
    pytest.main([__file__])
