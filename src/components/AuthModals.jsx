"use client";

import { useAuth } from "../contexts/AuthContext";
import Modal from "./Modal";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";

export default function AuthModals() {
  const { loginModalOpen, signupModalOpen, closeLoginModal, closeSignupModal, openSignupModal, openLoginModal } = useAuth();

  return (
    <>
      <Modal open={loginModalOpen} onClose={closeLoginModal}>
        <LoginForm 
          onSuccess={closeLoginModal} 
          onClose={closeLoginModal} 
          onSignupClick={() => {
            closeLoginModal();
            openSignupModal();
          }}
        />
      </Modal>
      <Modal open={signupModalOpen} onClose={closeSignupModal}>
        <SignupForm 
          onSuccess={closeSignupModal} 
          onClose={closeSignupModal} 
          onLoginClick={() => {
            closeSignupModal();
            openLoginModal();
          }}
        />
      </Modal>
    </>
  );
} 