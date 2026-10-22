var e=`#include <iostream>
#include <vector>

using vecInt = std::vector<int>;

int main() {
    vecInt vec{1, 2, 3};
    for (const auto& e : vec) {
        std::cout << e << " ";
    }
    std::cout << std::endl;
    return 0;
}
`;export{e as default};