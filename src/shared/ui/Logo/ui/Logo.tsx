import { Link } from 'react-router-dom';
import s from './Logo.module.css';
import LogoIcon from '../assets/logo.svg';

export const Logo = () => {
	return (
		<Link to='/'>
			<img className={s['logo__pic']} src={LogoIcon} alt='Логотип компании' />
		</Link>
	);
};
