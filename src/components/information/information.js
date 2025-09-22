import { PLAYER_ACTION, PLAYER_NAME, STATUS } from '../../const';
import { InformationLayout } from './information-layout';
import {selectCurrentPlayer, selectStatus} from '../../selectors';
import { useSelector } from 'react-redux';

export const InformationContainer = () => {
	const status = useSelector(selectStatus);
	const currentPlayer = useSelector(selectCurrentPlayer);
	
	const playerAction = PLAYER_ACTION[status];
	const playerName = PLAYER_NAME[currentPlayer];

	const information =
		status === STATUS.DRAW ? 'Ничья' : `${playerAction}: ${playerName}`;

	return <InformationLayout information={information} />;
};

