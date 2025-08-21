import { useState } from "react";
import fetchData from "../../../shared/fetchData";
import Button from "../../../components/UI/Button/Button";
import Input from "../../../components/UI/Input/Input";
import { checkValidity, updateObject } from "../../../shared/utility";
import { toast } from "react-toastify";

const BlockAccount = (props) => {
  const [isBlock, setIsBlock] = useState(props.isBlock);
  const [rerender, setRerender] = useState(false);
  const [blockDescription, setBlockDescription] = useState({
    text: {
      elementType: "input",
      elementConfig: {
        type: "text",
        placeholder: "علت بلاک شدن",
      },
      validation: {
        // required: true
      },
      errorMessage: "فیلد اجباری",
      valid: true,
      value: "",
    },
  });
  const inputChangedHandlerBlock = (event, controlName) => {
    const updatedControls = updateObject(blockDescription, {
      [controlName]: updateObject(blockDescription[controlName], {
        value: event.target.value,
        valid: checkValidity(
          event.target.value,
          blockDescription[controlName].validation
        ),
      }),
    });
    setBlockDescription(updatedControls);
  };
  const blockAccountSubmit = (event) => {
    let valid = true;
    const block = blockDescription;
    if (isBlock == false) {
      for (let key in block) {
        if (block[key].value == "") {
          block[key].valid = false;
          valid = false;
        }
      }
    }
    if (!valid) {
      setBlockDescription(block);
      setRerender(!rerender);
    } else {
      var info = {
        account: {
          id: props.accountId,
          blockDescription: block.text.value,
        },
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/accounts/blockAccount";
      fetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          if (result.status == "0") {
            props.reloadGrid();
          } else {
            toast.error(result.persianMessage);
          }
        })
        .catch((error) => console.log(error));
    }
  };

  const blockElementsArray = [];
  for (let key in blockDescription) {
    blockElementsArray.push({
      id: key,
      config: blockDescription[key],
    });
  }
  let blockForm = blockElementsArray.map((formElement) => {
    let className = "12 mt-3";
    if (formElement.id == "comment") {
      className = "12 mt-3";
    }
    return (
      <Input
        key={formElement.id}
        elementType={formElement.config.elementType}
        elementConfig={formElement.config.elementConfig}
        value={formElement.config.value}
        invalid={!formElement.config.valid}
        shouldValidate={formElement.config.validation}
        placeholder={formElement.config.placeholder}
        errorMessage={formElement.config.errorMessage}
        col={className}
        changed={(event) => inputChangedHandlerBlock(event, formElement.id)}
      />
    );
  });

  return (
    <div>
      <div className="row justify-content-center">
        {isBlock == false ? (
          <>{blockForm}</>
        ) : (
          "آیا از آنبلاک کردن مطمئن هستید؟"
        )}
      </div>
      <div className="row justify-content-center mt-5">
        <Button btnType="Success" clicked={blockAccountSubmit}>
          بله
        </Button>
      </div>
    </div>
  );
};

export default BlockAccount;
