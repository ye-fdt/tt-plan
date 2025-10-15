import React from 'react'
import { injectReducer } from 'app/state'
import { State } from 'app/types/store'

const withReducer = (key: string, reducer: State) => (WrappedComponent: any) =>
  class extends React.PureComponent {
    constructor(props: Readonly<{}>) {
      super(props)
      injectReducer(key, reducer)
    }

    render() {
      return <WrappedComponent {...this.props} />
    }
  }

export default withReducer
