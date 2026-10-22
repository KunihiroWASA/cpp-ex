var e=`#include <initializer_list>
#include <vector>

class myclass {
    std::vector<int> data_;

  public:
    myclass(std::initializer_list<int> init)
        : data_(init.begin(), init.end()) {}
};

int main() {
    myclass v = {3, 1, 4};
    return 0;
}`;export{e as default};