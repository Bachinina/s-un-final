import classNames from 'classnames';
import { useNavigate } from 'react-router-dom';
import { Button } from '@shared/ui/Button';
import { ButtonBack } from '@shared/ui/ButtonBack';
import { Input } from '@shared/ui/Input';
import s from './ProfilePage.module.css';

export const ProfilePage = () => {
	const navigate = useNavigate();

	return (
		<div className='container content'>
			<ButtonBack onClick={() => navigate(-1)} />
			<h1 className={s['form__title']}>Мои данные</h1>
			<form className={classNames(s['form'], s['form'])}>
				<div className={s['form__row']}>
					<label className={s['form__label']} htmlFor='name'>
						{''}
						<Input
							variant='form'
							name='name'
							id='name'
							type='text'
							placeholder='Введите ваше имя'
						/>
					</label>
					<label className={s['form__label']}>
						{''}
						<Input
							variant='form'
							name='about'
							id='about'
							type='text'
							placeholder='Описание профессии'
						/>
					</label>
				</div>
				<div className={s['form__row']}>
					<label className={s['form__label']}>
						{''}
						<Input
							variant='form'
							name='avatar'
							id='avatar'
							type='url'
							placeholder='Введите ссылку на аватарку'
						/>
					</label>
					<label className={s['form__label']}>
						{''}
						<Input
							variant='form'
							name='email'
							id='email'
							type='text'
							placeholder='email'
						/>
					</label>
				</div>

				<Button
					variant='secondary'
					type='submit'
					className={classNames(s['form__btn'], s['maxContent'])}>
					Сохранить
				</Button>
			</form>
			<h2 className={s['form__title']}>Изменить пароль</h2>
			<form className={classNames(s['form'], s['form'])}>
				<div className={classNames(s['form__row'], s['form__row_min'])}>
					<label className={s['form__label']}>
						{''}
						<Input
							variant='form'
							name='password'
							id='password'
							type='password'
							placeholder='Пароль'
						/>
					</label>
				</div>
				<Button
					variant='secondary'
					type='submit'
					className={classNames(s['form__btn'], s['maxContent'])}>
					Сохранить
				</Button>
			</form>
		</div>
	);
};
