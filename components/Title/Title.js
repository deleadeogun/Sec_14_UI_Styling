import React from 'react';
import { Text } from 'react-native';

const Title = props => {
  return <Text style={{ fontSize: 24, color: '#022150' }}>{props.title}</Text>;
};

// Title.propTypes = {
//   title: PropTypes.string.isRequired
// };

export default Title;
