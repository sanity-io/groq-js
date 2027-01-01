import {fromJS} from '../../shared/values'
import {constantExecutor} from '../evaluate'
import type {FunctionSet} from '.'

const user: FunctionSet = {}
user['attributes'] = constantExecutor((_args, scope) => {
  return fromJS(scope.context.userAttributes)
})
export default user
