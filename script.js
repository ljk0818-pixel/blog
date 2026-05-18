/**
 * CineGravity Login Page Logic - Supabase Integration
 */

// Supabase Configuration (실제 환경에서는 빌드 시 주입하거나 보안 처리가 필요합니다)
const SUPABASE_URL = 'https://yvjdaizsregnphoszbyk.supabase.co';
const SUPABASE_KEY = 'sb_publishable_G9m3uomQo6EjkIgNqAOP-A_xymM96mI';

// Supabase Client 초기화
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    const eyeIcon = document.getElementById('eyeIcon');
    const signupBtn = document.querySelector('.btn-secondary');
    const submitBtn = loginForm.querySelector('.btn-primary');
    const submitBtnText = submitBtn.querySelector('span') || submitBtn;

    let isSignUpMode = false;

    /**
     * 비밀번호 표시/숨김 토글 기능
     */
    togglePasswordBtn.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        const iconName = type === 'password' ? 'eye' : 'eye-off';
        eyeIcon.setAttribute('data-lucide', iconName);
        lucide.createIcons();
    });

    /**
     * 로그인/회원가입 모드 전환
     */
    signupBtn.addEventListener('click', () => {
        isSignUpMode = !isSignUpMode;
        if (isSignUpMode) {
            submitBtn.innerHTML = 'Sign up <i data-lucide="user-plus"></i>';
            signupBtn.innerText = 'Already have an account? Login';
            document.querySelector('.title').innerText = 'Join the Crew';
            document.querySelector('.subtitle').innerText = 'Start your journey with CineGravity.';
        } else {
            submitBtn.innerHTML = 'Login <i data-lucide="arrow-right"></i>';
            signupBtn.innerText = 'Sign up';
            document.querySelector('.title').innerText = 'CineGravity';
            document.querySelector('.subtitle').innerText = 'Enter the screening room.';
        }
        lucide.createIcons();
    });

    /**
     * 폼 제출 처리 (Supabase 연동)
     */
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('username').value;
        const password = passwordInput.value;

        try {
            // 유효성 검사
            if (!validateEmail(email)) {
                throw new Error('올바른 이메일 형식을 입력해주세요.');
            }
            if (password.length < 8) {
                throw new Error('비밀번호는 최소 8자 이상이어야 합니다.');
            }

            setLoading(true);

            if (isSignUpMode) {
                // 회원가입 처리
                const { data, error } = await supabaseClient.auth.signUp({
                    email,
                    password,
                });
                if (error) throw error;
                alert('회원가입 확인 메일이 발송되었습니다. 메일함을 확인해주세요!');
            } else {
                // 로그인 처리
                const { data, error } = await supabaseClient.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;
                
                // 로그인 성공 시 메인 페이지로 이동
                window.location.href = 'main.html';
            }

        } catch (error) {
            handleError(error.message);
        } finally {
            setLoading(false);
        }
    });

    function setLoading(isLoading) {
        submitBtn.disabled = isLoading;
        if (isLoading) {
            submitBtn.dataset.originalContent = submitBtn.innerHTML;
            submitBtn.innerText = isSignUpMode ? 'Signing up...' : 'Signing in...';
        } else {
            submitBtn.innerHTML = submitBtn.dataset.originalContent || (isSignUpMode ? 'Sign up' : 'Login');
        }
    }

    function handleError(message) {
        console.error('Auth Error:', message);
        alert(`인증 오류: ${message}`);
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
});
