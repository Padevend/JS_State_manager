export class State{
    constructor(initialValue, widgetId){
        this._state = initialValue;
        this._widget = document.getElementById(widgetId);
        this._id = widgetId
        this._pattern = this._widget.outerHTML;
        this._mount();
    }

    _mount(){
        const newNode = document.createElement('div');
        newNode.innerHTML = this.render();
        const renderedNode = newNode.firstElementChild;
        if (renderedNode) {
            this._widget.replaceWith(renderedNode);
            this._widget = renderedNode;
        }
    }

    get value(){
        return this._state;
    }

    setState(newState){
        this._state = newState
        this._mount()
    }

    render(){
        let pattern = this._pattern
        let array = this._pattern.match(/\{\{(.*?)\}\}/g);
        for(let key of array){
            let query = key
                .replace("{{", "")
                .replace("}}", "")
                .replaceAll(`@${this._id}`, "this._state")
                .trim()
            let reg = eval(query)
            pattern = pattern.replaceAll(key, reg);
        }
        
        return pattern
    }
}