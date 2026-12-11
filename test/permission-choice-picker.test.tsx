// Flow contract: reuse shared test fixtures and canonical types; do not introduce duplicated literals.
// Filtering is presentation only: it preserves off-screen selections, emits opaque host values and never selects a tenant or resolves an identity.
import React from 'react'
import {afterEach,expect,it,vi} from 'vitest'
import {cleanup,render,screen,fireEvent,within} from '@testing-library/react'
import {PermissionChoicePicker} from '../src/permission-choice-picker'
afterEach(cleanup)
it('filters supplied labels while keeping selected chips and removing only the chosen value',()=>{
 // These opaque choices deliberately test that the renderer contains no country or sector catalog.
 const onChange=vi.fn(),options=[{value:'first',label:'First choice'},{value:'second',label:'Second choice'}]
 render(<PermissionChoicePicker label="Choices" filterLabel="Find a choice" removeLabel="Remove" options={options} values={['second']} onChange={onChange}/>)
 fireEvent.change(screen.getByRole('searchbox',{name:'Find a choice'}),{target:{value:'First'}})
 expect(screen.queryByRole('checkbox',{name:'Second choice'})).toBeNull()
 expect(screen.getByRole('button',{name:'Remove Second choice'})).toBeTruthy()
 fireEvent.click(screen.getByRole('checkbox',{name:'First choice'}))
 expect(onChange).toHaveBeenLastCalledWith(['second','first'])
 fireEvent.click(screen.getByRole('button',{name:'Remove Second choice'}))
 expect(onChange).toHaveBeenLastCalledWith([])
})

it('offers only unselected choices in select mode while retaining every saved value',()=>{
 const onChange=vi.fn()
 const options=[{value:'first',label:'First choice'},{value:'second',label:'Second choice'},{value:'third',label:'Third choice',disabled:true}]
 const initial=['unknown-saved-choice','first']
 const props={label:'Choices',filterLabel:'Choose an option',removeLabel:'Remove',options,onChange,selectionPlaceholder:'Select'}
 const {rerender}=render(<PermissionChoicePicker {...props} values={initial}/>)
 const select=screen.getByRole('combobox',{name:'Choose an option'})
 expect(select).toHaveValue('')
 expect(within(select).getByRole('option',{name:'Select'})).toBeDisabled()
 expect(within(select).queryByRole('option',{name:'First choice'})).toBeNull()
 expect(within(select).getByRole('option',{name:'Third choice'})).toBeDisabled()
 expect(onChange).not.toHaveBeenCalled()
 fireEvent.change(select,{target:{value:'second'}})
 expect(onChange).toHaveBeenLastCalledWith([...initial,'second'])
 rerender(<PermissionChoicePicker {...props} values={[...initial,'second']}/>)
 expect(within(select).queryByRole('option',{name:'Second choice'})).toBeNull()
 fireEvent.click(screen.getByRole('button',{name:'Remove First choice'}))
 expect(onChange).toHaveBeenLastCalledWith(['unknown-saved-choice','second'])
})
