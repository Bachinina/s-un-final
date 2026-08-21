import { ReactNode, useEffect, useId } from 'react';
import { createPortal } from 'react-dom';
import s from './Modal.module.css';

type ModalProps = {
	isOpen: boolean;
	title: string;
	children: ReactNode;
	onClose: () => void;
};

export const Modal = ({ isOpen, title, children, onClose }: ModalProps) => {
	const titleId = useId();

	useEffect(() => {
		if (!isOpen) return;

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') onClose();
		};

		document.addEventListener('keydown', handleKeyDown);

		return () => {
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, [isOpen, onClose]);

	if (!isOpen) return null;

	const modalRoot = document.getElementById('modal-root');
	if (!modalRoot) return null;

	return createPortal(
		<div className={s.overlay}>
			<button
				className={s.backdrop}
				type='button'
				tabIndex={-1}
				aria-label='Закрыть модальное окно'
				onClick={onClose}
			/>
			<div
				className={s.modal}
				role='dialog'
				aria-modal='true'
				aria-labelledby={titleId}>
				<button
					className={s.closeButton}
					type='button'
					aria-label='Закрыть модальное окно'
					onClick={onClose}>
					<span aria-hidden='true'>&times;</span>
				</button>
				<h2 id={titleId} className={s.title}>
					{title}
				</h2>
				{children}
			</div>
		</div>,
		modalRoot
	);
};
