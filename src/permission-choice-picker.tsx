'use client'
import {useId,useState} from 'react'
import type {PermissionEditorSelection} from './permission-rule-editor.js'

/** Search only filters rendering. Hidden host-selected values remain selected. */
export function PermissionChoicePicker({label,filterLabel,removeLabel,selectionPlaceholder,options,values,onChange}:PermissionEditorSelection&Readonly<{filterLabel:string;removeLabel:string;selectionPlaceholder?:string}>){
 const [filter,setFilter]=useState(''),id=useId(),query=filter.trim().toLocaleLowerCase()
 const visible=options.filter(option=>!query||`${option.label} ${option.value}`.toLocaleLowerCase().includes(query))
 const unselected=options.filter(option=>!values.includes(option.value))
 function select(value:string){
  if(unselected.some(option=>option.value===value&&!option.disabled))onChange([...values,value])
 }
 return <fieldset className="afcc-permission-picker"><legend>{label}</legend>
  <label htmlFor={id}>{filterLabel}</label>
  {selectionPlaceholder===undefined
   ? <input id={id} type="search" value={filter} onChange={event=>setFilter(event.currentTarget.value)}/>
   : <select id={id} value="" disabled={!unselected.some(option=>!option.disabled)} onChange={event=>select(event.currentTarget.value)}>
       <option value="" disabled>{selectionPlaceholder}</option>
       {unselected.map(option=><option key={option.value} value={option.value} disabled={option.disabled}>{option.label}</option>)}
     </select>}
  <ul className="afcc-permission-chips">{options.filter(option=>values.includes(option.value)).map(option=><li key={option.value}><button type="button" disabled={option.disabled} aria-label={`${removeLabel} ${option.label}`} onClick={()=>onChange(values.filter(value=>value!==option.value))}>{option.label} ×</button></li>)}</ul>
  {selectionPlaceholder===undefined&&<div className="afcc-permission-picker-options">{visible.map(option=><label key={option.value}><input type="checkbox" value={option.value} checked={values.includes(option.value)} disabled={option.disabled} onChange={event=>onChange(event.currentTarget.checked?[...new Set([...values,option.value])]:values.filter(value=>value!==option.value))}/>{option.label}</label>)}</div>}
 </fieldset>
}
