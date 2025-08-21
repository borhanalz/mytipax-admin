import React, { Component } from "react";
import FetchData from "../../../shared/fetchData";
import ReactPaginate from "react-paginate";
import "./Faq.css";
import Title from "../../../components/Faq/Title/Title";
import Content from "../../../components/Faq/Content/Content";
import Modal from "../../../components/UI/Modal/Modal";
import Button from "../../../components/UI/Button/Button";
import Select from "../../../components/UI/Select/Select";
import Add from "@material-ui/icons/Add";
import { updateObject } from "../../../shared/utility";
import Input from "../../../components/UI/Input/Input";

class Faq extends Component {
  state = {
    titleControl: {
      description: {
        elementType: "input",
        elementConfig: {
          type: "text",
          placeholder: "عنوان",
        },
        validation: {
          required: true,
        },
        errorMessage: "فیلد اجباری",
        valid: true,
        value: "",
      },
    },
    content: {
      question: {
        elementType: "input",
        elementConfig: {
          type: "textarea",
          placeholder: "سوال",
        },
        validation: {
          required: true,
        },
        errorMessage: "فیلد اجباری",
        valid: true,
        value: "",
      },
      response: {
        elementType: "input",
        elementConfig: {
          type: "textarea",
          placeholder: "پاسخ",
        },
        validation: {
          required: true,
        },
        errorMessage: "فیلد اجباری",
        valid: true,
        value: "",
      },
    },
    offset: 1,
    perPage: 3,
    pageCount: 0,
    titles: [],
    offsetC: 1,
    perPageC: 3,
    pageCountC: 0,
    contents: [],
    titleId: "",
    contentId: "",
    question: "",
    response: "",
  };

  componentDidMount() {
    var info = {
      pl: this.state.perPage,
      pn: this.state.offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/contents/getFaqTitles";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({
          pageCount: result.count / parseInt(this.state.perPage),
        });
        this.setState({ titles: result.faqTitles });
      })
      .catch((error) => console.log(error));
  }
  handlePageClick = (e) => {
    this.setState({ offset: e.selected + 1 });
    var info = {
      pl: this.state.perPage,
      pn: e.selected + 1,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/contents/getFaqTitles";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ titles: result.faqTitles });
        this.setState({
          pageCount: result.count / parseInt(this.state.perPage),
        });
        this.setState({ contents: [], titleId: "" });
      })
      .catch((error) => console.log(error));
  };
  contentHandlePageClick = (e) => {
    this.setState({ offsetC: e.selected + 1 });
    var info = {
      faqContent: {
        faqTitleId: this.state.titleId,
      },
      pl: this.state.perPageC,
      pn: e.selected + 1,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/contents/getFaqContents";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ contents: result.faqContents });
        this.setState({
          pageCountC: result.count / parseInt(this.state.perPageC),
        });
      })
      .catch((error) => console.log(error));
  };

  chooseTitle = (event, id) => {
    this.setState({ titleId: id });
    var info = {
      faqContent: {
        faqTitleId: id,
      },
      pl: this.state.perPageC,
      pn: this.state.offsetC,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/contents/getFaqContents";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({ contents: result.faqContents });
        this.setState({
          pageCountC: result.count / parseInt(this.state.perPage),
        });
      })
      .catch((error) => console.log(error));
  };

  editContent = (event, id) => {
    this.setState({ contentId: id });
    const content = this.state.contents.filter((c) => c.id == id)[0];
    let question = "";
    let response = "";
    let titleId = "";
    for (let key in content) {
      if (key == "question") {
        question = content[key];
      } else if (key == "response") {
        response = content[key];
      } else if (key == "faqTitleId") {
        titleId = content[key];
      }
    }
    const title = this.state.titles.filter((t) => (t.id = titleId))[0];
    this.setState({
      question: question,
      response: response,
      title: { value: title.id, label: title.description },
    });
    this.refs.child.openModal();
  };
  questionInputHandler = (event) => {
    this.setState({ question: event.target.value });
  };
  responseInputHandler = (event) => {
    this.setState({ response: event.target.value });
  };
  updateContent = (event) => {
    var info = {
      faqContent: {
        faqTitleId: this.state.titleId,
        id: this.state.contentId,
        question: this.state.question,
        response: this.state.response,
      },
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/contents/updateFaqContent";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        var info = {
          faqContent: {
            faqTitleId: this.state.titleId,
          },
          pl: this.state.perPageC,
          pn: this.state.offsetC,
        };
        var raw = JSON.stringify(info);
        var url = "management/api/v1/contents/getFaqContents";
        FetchData(raw, url)
          .then((response) => response.json())
          .then((result) => {
            this.setState({ contents: result.faqContents });
            this.setState({
              pageCountC: result.count / parseInt(this.state.perPage),
            });
          })
          .catch((error) => console.log(error));
        this.refs.child.closeModal();
      })
      .catch((error) => console.log(error));
  };

  insertNewTitle = (event) => {
    let valid = true;
    const titleControl = this.state.titleControl;
    for (let key in titleControl) {
      if (titleControl[key].value == "") {
        titleControl[key].valid = false;
        valid = false;
      }
    }

    if (valid == true) {
      var info = {
        faqTitle: {
          description: this.state.titleControl.description.value,
        },
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/contents/insertFaqTitle";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          this.refs.newTitle.closeModal();
          var info = {
            pl: this.state.perPage,
            pn: this.state.offset,
          };
          var raw = JSON.stringify(info);
          var url = "management/api/v1/contents/getFaqTitles";
          FetchData(raw, url)
            .then((response) => response.json())
            .then((result) => {
              this.setState({
                pageCount: result.count / parseInt(this.state.perPage),
              });
              this.setState({ titles: result.faqTitles });
            })
            .catch((error) => console.log(error));
        })
        .catch((error) => console.log(error));
    } else {
      this.setState({ titleControl });
    }
  };
  insertNewContent = (event) => {
    let valid = true;
    const content = this.state.content;
    for (let key in content) {
      if (content[key].value == "") {
        content[key].valid = false;
        valid = false;
      }
    }
    if (valid == true) {
      var info = {
        faqContent: {
          faqTitleId: this.state.titleId,
          question: this.state.content.question.value,
          response: this.state.content.response.value,
        },
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/contents/insertFaqContent";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          this.refs.newContent.closeModal();
          var info = {
            pl: this.state.perPage,
            pn: this.state.offset,
          };
          var raw = JSON.stringify(info);
          var url = "management/api/v1/contents/getFaqTitles";
          FetchData(raw, url)
            .then((response) => response.json())
            .then((result) => {
              this.setState({
                pageCount: result.count / parseInt(this.state.perPage),
              });
              this.setState({ titles: result.faqTitles });
            })
            .catch((error) => console.log(error));
        })
        .catch((error) => console.log(error));
    } else {
      this.setState({ content });
    }
  };

  titleChange = (selectedOption) => {
    this.setState({ title: selectedOption, titleId: selectedOption.value });
  };
  addNewTitle = (event) => {
    const title = this.state.titleControl;
    title.description.value = "";
    this.setState({ titleId: "", titleControl: title });
    this.refs.newTitle.openModal();
  };
  addNewContent = (event) => {
    this.refs.newContent.openModal();
    const content = this.state.content;
    for (let key in content) {
      content[key].value = "";
      content[key].valid = true;
    }
    this.setState({ content: content });
  };
  titleChangeState = (event, id) => {
    this.setState({ titleId: id });
    this.refs.titleState.openModal();
  };
  contentChangeState = (event, id) => {
    this.setState({ contentId: id });
    this.refs.contentState.openModal();
  };
  inputChangedHandler = (event, controlName) => {
    const updatedControls = updateObject(this.state.titleControl, {
      [controlName]: updateObject(this.state.titleControl[controlName], {
        value: event.target.value,
      }),
    });
    this.setState({ titleControl: updatedControls });
  };
  inputChangedHandlerContent = (event, controlName) => {
    const updatedControls = updateObject(this.state.content, {
      [controlName]: updateObject(this.state.content[controlName], {
        value: event.target.value,
      }),
    });
    this.setState({ content: updatedControls });
  };

  titleChangeStateSubmit = (event) => {
    var info = {
      faqTitle: {
        id: this.state.titleId,
      },
      faqTitle: {
        id: this.state.titleId,
      },
      pl: this.state.perPage,
      pn: this.state.offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/contents/changeFaqTitleState";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.refs.titleState.closeModal();
      })
      .catch((error) => console.log(error));
  };
  contentChangeStateSubmit = (event) => {
    var info = {
      faqContent: {
        id: this.state.contentId,
      },
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/contents/changeFaqContentState";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.refs.contentState.closeModal();
        var info = {
          faqContent: {
            faqTitleId: this.state.titleId,
          },
          pl: this.state.perPageC,
          pn: this.state.offsetC,
        };
        var raw = JSON.stringify(info);
        var url = "management/api/v1/contents/getFaqContents";
        FetchData(raw, url)
          .then((response) => response.json())
          .then((result) => {
            this.setState({ contents: result.faqContents });
            this.setState({
              pageCountC: result.count / parseInt(this.state.perPage),
            });
          })
          .catch((error) => console.log(error));
      })
      .catch((error) => console.log(error));
  };
  editTitleModal = (event, id) => {
    const ti = this.state.titles.filter((t) => t.id == id)[0];

    const titleControl = this.state.titleControl;
    titleControl.description.value = ti.description;
    this.setState({ titleControl: titleControl, titleId: id });
    this.refs.editTitle.openModal();
  };
  editTitleSubmit = (event) => {
    let valid = true;
    const titleControl = this.state.titleControl;
    for (let key in titleControl) {
      if (titleControl[key].value == "") {
        titleControl[key].valid = false;
        valid = false;
      }
    }

    if (valid == true) {
      var info = {
        faqTitle: {
          description: this.state.titleControl.description.value,
          id: this.state.titleId,
        },
      };
      var raw = JSON.stringify(info);
      var url = "management/api/v1/contents/updateFaqTitle";
      FetchData(raw, url)
        .then((response) => response.json())
        .then((result) => {
          this.refs.editTitle.closeModal();
        })
        .catch((error) => console.log(error));
    } else {
      this.setState({ titleControl });
    }
  };
  afterCloseModal = (event) => {
    var info = {
      pl: this.state.perPage,
      pn: this.state.offset,
    };
    var raw = JSON.stringify(info);
    var url = "management/api/v1/contents/getFaqTitles";
    FetchData(raw, url)
      .then((response) => response.json())
      .then((result) => {
        this.setState({
          pageCount: result.count / parseInt(this.state.perPage),
        });
        this.setState({ titles: result.faqTitles });
      })
      .catch((error) => console.log(error));

    // var info = {
    //     "faqContent": {
    //         "faqTitleId": this.state.titleId
    //     },
    //     "pl": this.state.perPageC,
    //     "pn": this.state.offsetC,
    //
    // }
    // var raw = JSON.stringify(info)
    // var url = 'contents/getFaqContents'
    // FetchData(raw, url).then(response => response.json())
    //     .then(result => {
    //         this.setState({ contents: result.faqContents })
    //         this.setState({ pageCountC: result.count / parseInt(this.state.perPage) })
    //     })
    //     .catch(error => console.log(error))
  };

  render() {
    const faqs = this.state.titles.map((f) => {
      return (
        <Title
          editTitle={(event) => this.editTitleModal(event, f.id)}
          titleChangeState={(event) => this.titleChangeState(event, f.id)}
          addNewContent={this.addNewContent}
          active={this.state.titleId == f.id}
          chooseTitle={(event) => this.chooseTitle(event, f.id)}
          title={f}
        />
      );
    });
    let contents = "";
    if (
      (this.state.contents == null || this.state.contents.length == 0) &&
      this.state.titleId != ""
    ) {
      contents = (
        <div className="row justify-content-center">
          <div className="Empty">
            <div className="row justify-content-center">
              <div className="EmptuText">
                هیچ رکوردی برای موضوع انتخاب شده ثبت نشده!
              </div>
            </div>
          </div>
        </div>
      );
    } else {
      contents = this.state.contents.map((f) => {
        return (
          <Content
            contentChangeState={(event) => this.contentChangeState(event, f.id)}
            editContent={(event) => this.editContent(event, f.id)}
            content={f}
          />
        );
      });
    }
    let titles = [];
    if (this.state.titles != null && this.state.titles.length != 0) {
      let titleList = [...this.state.titles];
      titleList.map((b) => {
        titles.push({
          value: b.id,
          label: b.description,
        });
      });
    }
    const editContent = (
      <div className="EditModal">
        <div className="row pr-4 mr-5">
          <Select
            name="form-field-name"
            value={this.state.title}
            placeholder="موضوع"
            options={titles}
            onChange={this.titleChange}
            className="FaqSelectBox"
          />
        </div>
        <div className="row justify-content-center mt-3">
          سوال:
          <textarea
            className="FaqTextarea"
            value={this.state.question}
            onChange={this.questionInputHandler}
          ></textarea>
        </div>
        <div className="row justify-content-center mt-3">
          پاسخ:
          <textarea
            className="FaqTextarea"
            value={this.state.response}
            onChange={this.responseInputHandler}
          ></textarea>
        </div>
        <div className="row justify-content-center mt-5">
          <Button btnType="Success" clicked={this.updateContent}>
            ثبت
          </Button>
        </div>
      </div>
    );

    const formElementsArray = [];
    for (let key in this.state.titleControl) {
      formElementsArray.push({
        id: key,
        config: this.state.titleControl[key],
      });
    }
    let form = formElementsArray.map((formElement) => {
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
          col="8 mt-3"
          changed={(event) => this.inputChangedHandler(event, formElement.id)}
        />
      );
    });
    const newTitleContent = (
      <div className="row justify-content-center ">
        <div className="FaqModal">
          <div className="row justify-content-center ">{form}</div>
          <div className="row justify-content-center mt-4">
            <Button btnType="Success" clicked={this.insertNewTitle}>
              ثبت
            </Button>
          </div>
        </div>
      </div>
    );
    const formElementsArrayC = [];
    for (let key in this.state.content) {
      formElementsArrayC.push({
        id: key,
        config: this.state.content[key],
      });
    }
    let cForm = formElementsArrayC.map((formElement) => {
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
          className="FaqTextarea"
          col="8 mt-3"
          changed={(event) =>
            this.inputChangedHandlerContent(event, formElement.id)
          }
        />
      );
    });
    const newContent = (
      <div className="row justify-content-center ">
        <div className="ModalContent">
          <div className="row justify-content-center ">{cForm}</div>
          <div className="row justify-content-center mt-4">
            <Button btnType="Success" clicked={this.insertNewContent}>
              ثبت
            </Button>
          </div>
        </div>
      </div>
    );

    const formElementsArrayT = [];
    for (let key in this.state.titleControl) {
      formElementsArrayT.push({
        id: key,
        config: this.state.titleControl[key],
      });
    }
    let tForm = formElementsArrayT.map((formElement) => {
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
          col="8 mt-3"
          changed={(event) => this.inputChangedHandler(event, formElement.id)}
        />
      );
    });
    const editTitle = (
      <div className="row justify-content-center ">
        <div className="ModalContent">
          <div className="row justify-content-center ">{tForm}</div>
          <div className="row justify-content-center mt-4">
            <Button btnType="Success" clicked={this.editTitleSubmit}>
              ثبت
            </Button>
          </div>
        </div>
      </div>
    );
    const titleState = (
      <div className="row justify-content-center ">
        <div className="ModalContent">
          <div className="row justify-content-center ">
            آیا از تغییر وضعیت مطمئن هستید؟
          </div>
          <div className="row justify-content-center mt-4">
            <Button btnType="Success" clicked={this.titleChangeStateSubmit}>
              ثبت
            </Button>
          </div>
        </div>
      </div>
    );
    const contentState = (
      <div className="row justify-content-center ">
        <div className="ModalContent">
          <div className="row justify-content-center ">
            آیا از تغییر وضعیت مطمئن هستید؟
          </div>
          <div className="row justify-content-center mt-4">
            <Button btnType="Success" clicked={this.contentChangeStateSubmit}>
              ثبت
            </Button>
          </div>
        </div>
      </div>
    );
    const permission = sessionStorage.getItem("permission");
    return (
      <div className="FaqCntnr">
        {!!permission && permission.includes("CONTENT_WRITE") ? (
          <div className="row justify-content-center mt-3 ml-3">
            <div className="GeneralBtn">
              <div onClick={this.addNewTitle} className="Add">
                <Add className="FaqIcon" />
              </div>
            </div>
          </div>
        ) : (
          ""
        )}
        {faqs}
        <div className="row justify-content-center">
          <ReactPaginate
            previousLabel={"→قبلی"}
            nextLabel={"بعدی←"}
            forcePage={
              this.state.offset >= 0 ? this.state.offset - 1 : this.state.offset
            }
            breakLabel={"..."}
            breakClassName={"break-me"}
            pageCount={this.state.pageCount}
            marginPagesDisplayed={window.innerWidth > 700 ? 2 : 0}
            pageRangeDisplayed={window.innerWidth > 700 ? 5 : 0}
            onPageChange={this.handlePageClick}
            containerClassName="pagination"
            subContainerClassName={"pages pagination"}
            activeClassName={"active"}
          />
        </div>
        {contents}
        {this.state.contents != null && this.state.contents.length != 0 ? (
          <div className="row justify-content-center">
            <ReactPaginate
              previousLabel={"→قبلی"}
              nextLabel={"بعدی←"}
              forcePage={
                this.state.offset >= 0
                  ? this.state.offset - 1
                  : this.state.offset
              }
              breakLabel={"..."}
              breakClassName={"break-me"}
              pageCount={this.state.pageCountC}
              marginPagesDisplayed={window.innerWidth > 700 ? 2 : 0}
              pageRangeDisplayed={window.innerWidth > 700 ? 5 : 0}
              onPageChange={this.contentHandlePageClick}
              containerClassName="pagination"
              subContainerClassName={"pages pagination"}
              activeClassName={"active"}
            />
          </div>
        ) : (
          ""
        )}
        <Modal
          content={editContent}
          ref="child"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        <Modal
          content={newTitleContent}
          ref="newTitle"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        <Modal
          content={newContent}
          ref="newContent"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        <Modal
          content={titleState}
          ref="titleState"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        <Modal
          content={contentState}
          ref="contentState"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
        <Modal
          content={editTitle}
          ref="editTitle"
          closePermission={true}
          closeModal={(event) => this.afterCloseModal(event)}
        />
      </div>
    );
  }
}

export default Faq;
