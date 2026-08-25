import { forwardRef } from 'react'

// Adaptado de https://www.material-tailwind.com/docs/html/checkbox

const CheckBox = forwardRef((props, ref) => {
	const checkboxProps = Object.assign({}, props, {label: undefined, children: undefined})
	return (
		<div>
			<div className="inline-flex items-center">
				<label className="flex items-center cursor-pointer relative">
					<input type="checkbox"
						ref={ref}
						className="peer h-5 w-5 cursor-pointer transition-all appearance-none rounded shadow hover:shadow-md border-2 border-yellow checked:bg-darkyellow checked:border-yellow"
						{...checkboxProps}
					/>
					<span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
						<svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" stroke="currentColor" strokeWidth="1">
							<path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd">
							</path>
						</svg>
					</span>
				</label>
				<label className="cursor-pointer ml-2 text-sm text-yellow">
					{props.label}
				</label>
			</div>
			<>{props.children}</>
		</div>
	)
})
export default CheckBox
