import { ReactNode, useId, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import s from './Modal.module.css';

type ModalProps = {
	isOpen: boolean;
	title: string;
	children: ReactNode;
	onClose: () => void;
};

export const Modal = ({ isOpen, title, children, onClose }: ModalProps) => {
	const closeButtonRef = useRef<HTMLButtonElement>(null);
	const triggerRef = useRef<HTMLElement | null>(null);
	const titleId = useId();

	useLayoutEffect(() => {
		if (!isOpen) return;

		if (
			document.activeElement instanceof HTMLElement &&
			document.activeElement !== closeButtonRef.current
		) {
			triggerRef.current = document.activeElement;
		}

		closeButtonRef.current?.focus();

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') onClose();
		};

		document.addEventListener('keydown', handleKeyDown);

		return () => {
			document.removeEventListener('keydown', handleKeyDown);
			requestAnimationFrame(() => {
				if (!document.getElementById(titleId)) triggerRef.current?.focus();
			});
		};
	}, [isOpen, onClose, titleId]);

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
					ref={closeButtonRef}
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
