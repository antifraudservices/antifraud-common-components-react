// Flow contract: reuse shared test fixtures and canonical types; do not introduce duplicated literals.
// A verified host supplies opaque operations. Selecting an operation emits an intent independently of sections, roles and the allow/deny decision.
import {cleanup,fireEvent,render,screen,within} from '@testing-library/react'
import {afterEach,describe,expect,it,vi} from 'vitest'
import {PermissionRuleEditor,type PermissionRuleEditorProps} from '../src/index.js'

afterEach(cleanup)

const read={value:'first',label:'Consult'}
const download={value:'second',label:'Download'}
const verify={value:'third',label:'Confirm with issuer',disabled:true}
const operation={label:'Action',value:'',options:[read,download,verify]}
const noop=()=>undefined

function editor(overrides:Partial<PermissionRuleEditorProps>={}){
 const field={label:'Target',value:read.value,options:[read]}
 return <PermissionRuleEditor title="Permission" purpose={{...field,label:'Purpose'}} recipient={field}
  decision={{...field,label:'Decision'}} roles={{label:'Roles',options:[],values:[],onChange:noop}}
  sections={{label:'Records',groups:[],values:[],onChange:noop}}
  copy={{cancel:'Cancel',submit:'Save',required:'Select'}} onSubmit={noop} {...overrides}/>
}

describe('host-controlled permission action',()=>{
 it('renders the action catalogue and reports an explicit choice without triggering other changes',()=>{
  const onAction=vi.fn(),onDecision=vi.fn(),onSubmit=vi.fn(),onTargets=vi.fn()
  const props={action:{...operation,onChange:onAction},
   decision:{...operation,label:'Decision',onChange:onDecision},
   sections:{label:'Records',groups:[],values:[],onChange:onTargets},onSubmit}
  const {rerender}=render(editor(props))
  const action=screen.getByRole('combobox',{name:'Action'})
  expect(action).toHaveValue('')
  expect(within(action).getByRole('option',{name:verify.label})).toBeDisabled()
  expect(onAction).not.toHaveBeenCalled()
  fireEvent.change(action,{target:{value:download.value}})
  expect(onAction).toHaveBeenCalledExactlyOnceWith(download.value)
  expect(onDecision).not.toHaveBeenCalled()
  expect(onTargets).not.toHaveBeenCalled()
  expect(onSubmit).not.toHaveBeenCalled()
  rerender(editor({...props,action:{...props.action,value:download.value}}))
  expect(action).toHaveValue(download.value)
 })
 it('keeps the control optional for existing permission editors',()=>{
  render(editor())
  expect(screen.queryByRole('combobox',{name:'Action'})).toBeNull()
 })
 it('inherits the locked fieldset during a save',()=>{
  render(editor({action:{...operation,onChange:vi.fn()},busy:true}))
  expect(screen.getByRole('combobox',{name:'Action'})).toBeDisabled()
 })
})
